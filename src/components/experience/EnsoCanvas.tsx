'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

import type { DeviceTier } from './StageBoundary'

interface EnsoCanvasProps {
  isInView: boolean
  deviceTier: DeviceTier
  maxDpr: number
}

const MIST_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const MIST_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointerNdc;
  uniform float uPointerActive;
  uniform float uScroll;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);

    float t = uTime * 0.06;
    vec2 drift = vec2(t * 0.65, -t * 0.28 + uScroll * 0.22);

    float n1 = fbm(uv * 2.0 * aspect + drift);
    float n2 = fbm(uv * 3.6 * aspect - drift * 0.55 + vec2(n1 * 0.8));
    float mist = smoothstep(0.24, 0.88, n2);

    vec3 sageWash = vec3(0.55, 0.64, 0.46);
    vec3 earthWarm = vec3(0.62, 0.53, 0.45);

    vec2 sunCenter = vec2(0.66, 0.48);
    float sunDist = length((uv - sunCenter) * aspect);
    float sunWeight = exp(-sunDist * 2.1);

    vec3 col = mix(sageWash, earthWarm, sunWeight * 0.6);

    // Smooth continuous cursor watercolor halo synced 1:1 with cursor UV
    vec2 pointerUv = uPointerNdc * 0.5 + 0.5;
    float cursorDist = length((uv - pointerUv) * aspect);
    float cursorGlow = exp(-cursorDist * 3.4) * 0.16 * uPointerActive;

    float bottomFade = smoothstep(0.0, 0.34, uv.y);
    float topFade = smoothstep(1.0, 0.88, uv.y);
    float alpha = (mist * 0.15 + sunWeight * 0.09 + cursorGlow) * bottomFade * topFade;

    gl_FragColor = vec4(col, alpha);
  }
`

const ENSO_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointerLocal;
  uniform float uPointerActive;
  uniform float uScroll;

  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    float breath = sin(uTime * 0.5235) * 0.5 + 0.5;
    vec3 pos = position;

    float driftAngle = uTime * 0.22 + aSeed * 6.2831;
    pos.x += cos(driftAngle) * 0.036 * (0.5 + breath * 0.5);
    pos.y += sin(driftAngle * 1.1) * 0.036 * (0.5 + breath * 0.5);
    pos.z += sin(uTime * 0.34 + aSeed * 10.0) * 0.08;

    pos.xy *= 1.0 + breath * 0.035;

    float scrollSpread = clamp(uScroll, 0.0, 1.5);
    pos.xy *= 1.0 + scrollSpread * 0.36;
    pos.z += scrollSpread * (aSeed - 0.5) * 1.5;

    // Exact local-space cursor ripple right under the pointer
    vec2 toParticle = pos.xy - uPointerLocal;
    float dist = length(toParticle);
    float radius = 1.15;
    float ripple = smoothstep(radius, 0.0, dist) * 0.34 * uPointerActive;
    vec2 dir = dist > 0.001 ? toParticle / dist : vec2(cos(aSeed * 6.2831), sin(aSeed * 6.2831));
    pos.xy += dir * ripple;
    pos.z += ripple * 0.7;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = 285.0 / max(-mvPosition.z, 1.0);
    gl_PointSize = aSize * uPixelRatio * (depthScale / 60.0) * (1.0 + ripple * 0.8);

    float shimmer = 0.64 + 0.3 * sin(uTime * 0.95 + aSeed * 16.0);
    vAlpha = shimmer * (1.0 - smoothstep(0.55, 1.25, scrollSpread));
  }
`

const ENSO_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float inkSoft = smoothstep(0.5, 0.08, d);
    float alpha = inkSoft * 0.44 * vAlpha;

    gl_FragColor = vec4(vColor, alpha);
  }
`

function buildEnsoGeometry(particleCount: number): THREE.BufferGeometry {
  const positions = new Float32Array(particleCount * 3)
  const sizes = new Float32Array(particleCount)
  const seeds = new Float32Array(particleCount)
  const colors = new Float32Array(particleCount * 3)

  const mossDeep = new THREE.Color('#354427')
  const mossPrimary = new THREE.Color('#50643C')
  const mossSoft = new THREE.Color('#7C9366')
  const earthWarm = new THREE.Color('#806C64')
  const tempColor = new THREE.Color()

  const ensoCount = Math.floor(particleCount * 0.82)

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3
    const seed = Math.random()
    seeds[i] = seed

    if (i < ensoCount) {
      const t = i / ensoCount
      const angle = 0.45 + t * Math.PI * 1.82

      const entryWeight = Math.min(1, t * 7.0)
      const tailTaper = Math.pow(1 - t, 0.54)
      const strokeWidth = 0.09 + 0.36 * entryWeight * tailTaper

      const radialSpread = (Math.random() - 0.5) * strokeWidth * (1 + t * 0.9)
      const baseRadius = 1.66 + Math.sin(angle * 2.0) * 0.05
      const r = baseRadius + radialSpread

      positions[i3] = Math.cos(angle) * r
      positions[i3 + 1] = Math.sin(angle) * r
      positions[i3 + 2] = (Math.random() - 0.5) * 0.28

      sizes[i] = (1.8 + Math.random() * 3.6) * (0.55 + tailTaper * 0.65)

      if (Math.random() > 0.78) {
        tempColor.copy(earthWarm).lerp(mossPrimary, 0.25)
      } else if (Math.random() > 0.55) {
        tempColor.copy(mossSoft)
      } else if (Math.random() > 0.35) {
        tempColor.copy(mossPrimary)
      } else {
        tempColor.copy(mossDeep)
      }
    } else {
      // Ambient spores spanning the full Hero width so cursor always interacts smoothly
      const radius = 0.6 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      positions[i3] = Math.cos(theta) * radius * 1.45 - 0.5
      positions[i3 + 1] = Math.sin(theta) * radius * 0.95
      positions[i3 + 2] = (Math.random() - 0.5) * 2.0

      sizes[i] = 1.2 + Math.random() * 2.5
      tempColor.copy(Math.random() > 0.42 ? mossSoft : earthWarm)
    }

    colors[i3] = tempColor.r
    colors[i3 + 1] = tempColor.g
    colors[i3 + 2] = tempColor.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))

  return geometry
}

export function EnsoCanvas({ isInView, deviceTier, maxDpr }: EnsoCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const isInViewRef = useRef(isInView)

  useEffect(() => {
    isInViewRef.current = isInView
  }, [isInView])

  useEffect(() => {
    const container = hostRef.current
    if (!container) return

    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)

    const renderer = new THREE.WebGLRenderer({
      antialias: deviceTier === 'high',
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const fov = 44
    const cameraZ = 5.4
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 30)
    camera.position.set(0, 0, cameraZ)

    const halfViewHeight = Math.tan(THREE.MathUtils.degToRad(fov * 0.5)) * cameraZ

    const mistScene = new THREE.Scene()
    const mistCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const mistUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width * dpr, height * dpr) },
      uPointerNdc: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uScroll: { value: 0 },
    }

    const mistGeometry = new THREE.PlaneGeometry(2, 2)
    const mistMaterial = new THREE.ShaderMaterial({
      vertexShader: MIST_VERTEX_SHADER,
      fragmentShader: MIST_FRAGMENT_SHADER,
      uniforms: mistUniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    })
    mistScene.add(new THREE.Mesh(mistGeometry, mistMaterial))

    const particleCount = deviceTier === 'high' ? 3600 : deviceTier === 'medium' ? 2100 : 1200
    const ensoGeometry = buildEnsoGeometry(particleCount)
    const ensoUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uPointerLocal: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uScroll: { value: 0 },
    }

    const ensoMaterial = new THREE.ShaderMaterial({
      vertexShader: ENSO_VERTEX_SHADER,
      fragmentShader: ENSO_FRAGMENT_SHADER,
      uniforms: ensoUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    })

    const ensoPoints = new THREE.Points(ensoGeometry, ensoMaterial)
    const updateEnsoOffset = (viewportWidth: number) => {
      ensoPoints.position.x = viewportWidth >= 1024 ? 1.05 : 0
      ensoPoints.position.y = viewportWidth >= 1024 ? 0.04 : 0.2
      const scale = viewportWidth >= 1024 ? 1.06 : viewportWidth >= 640 ? 0.9 : 0.78
      ensoPoints.scale.setScalar(scale)
    }
    updateEnsoOffset(width)
    scene.add(ensoPoints)

    const targetNdc = new THREE.Vector2(0, 0)
    const currentNdc = new THREE.Vector2(0, 0)
    let targetActive = 0
    let currentActive = 0

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      const insideY = event.clientY >= rect.top && event.clientY <= rect.bottom
      const insideX = event.clientX >= rect.left && event.clientX <= rect.right

      if (insideX && insideY) {
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
        const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1
        targetNdc.set(nx, ny)
        targetActive = 1
      } else {
        targetActive = 0
      }
    }

    const handlePointerLeave = () => {
      targetActive = 0
    }

    const handleResize = () => {
      width = container.clientWidth || window.innerWidth
      height = container.clientHeight || window.innerHeight
      const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr)

      renderer.setPixelRatio(nextDpr)
      renderer.setSize(width, height)

      camera.aspect = width / height
      camera.updateProjectionMatrix()

      mistUniforms.uResolution.value.set(width * nextDpr, height * nextDpr)
      ensoUniforms.uPixelRatio.value = nextDpr
      updateEnsoOffset(width)
    }

    let contextLost = false
    const handleContextLost = (event: Event) => {
      event.preventDefault()
      contextLost = true
    }

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    let rafId = 0
    const startTime = performance.now()
    let lastTime = startTime
    renderer.autoClear = false

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate)
      if (!isInViewRef.current || contextLost) {
        lastTime = now
        return
      }

      const dt = Math.min((now - lastTime) * 0.001, 0.05)
      lastTime = now

      const elapsed = (now - startTime) * 0.001
      const scrollRatio = window.scrollY / Math.max(window.innerHeight, 1)

      // Frame-rate independent smooth interpolation
      const followLerp = 1 - Math.exp(-8.5 * dt)
      const activeLerp = 1 - Math.exp(-4.5 * dt)
      currentNdc.lerp(targetNdc, followLerp)
      currentActive += (targetActive - currentActive) * activeLerp

      // Convert NDC exactly to Enso local coordinates on z=0 plane
      const halfViewWidth = halfViewHeight * camera.aspect
      const worldX = currentNdc.x * halfViewWidth
      const worldY = currentNdc.y * halfViewHeight
      const localScale = Math.max(ensoPoints.scale.x, 0.01)
      const localX = (worldX - ensoPoints.position.x) / localScale
      const localY = (worldY - ensoPoints.position.y) / localScale

      mistUniforms.uTime.value = elapsed
      mistUniforms.uPointerNdc.value.copy(currentNdc)
      mistUniforms.uPointerActive.value = currentActive
      mistUniforms.uScroll.value = scrollRatio

      ensoUniforms.uTime.value = elapsed
      ensoUniforms.uPointerLocal.value.set(localX, localY)
      ensoUniforms.uPointerActive.value = currentActive
      ensoUniforms.uScroll.value = scrollRatio

      ensoPoints.rotation.y = currentNdc.x * 0.16 * currentActive + Math.sin(elapsed * 0.18) * 0.06
      ensoPoints.rotation.x = -currentNdc.y * 0.12 * currentActive + Math.cos(elapsed * 0.15) * 0.04
      ensoPoints.rotation.z = elapsed * 0.02

      renderer.clear()
      renderer.render(mistScene, mistCamera)
      renderer.render(scene, camera)
    }

    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost)

      mistGeometry.dispose()
      mistMaterial.dispose()
      ensoGeometry.dispose()
      ensoMaterial.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [deviceTier, maxDpr])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
