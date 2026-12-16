# Design System — Templo Enkoji (Light Zen Emakimono)

> Direção de arte contemplativa, fluida e autoral para o Templo Budista Zen Enkoji (Itapecerica da Serra, SP).
> Conceito: **Um pergaminho contínuo (Emakimono) em tema claro de papel Washi, verde musgo do Enkoji e tons terrosos de madeira Hinoki — sem bordas corporativas ou divisões rígidas entre seções.**

## 1. Identidade Preservada

- **Logo Original:** Mantém integralmente a arte caligráfica original do Templo Enkoji (`src/assets/images/logo.png`) via componente [EnkojiLogo.tsx](file:///c:/Repos/Enkoji/src/components/ui/EnkojiLogo.tsx).
- **Caligrafia do Hero:** Preserva `Kaushan Script` (`--font-brush`) na assinatura monumental **"Templo Enkoji"**, mantendo a alma tradicional oriental do projeto original.
- **Paleta Autêntica (Light Theme):**
  - **Canvas Washi (`--color-washi`: `#F5F2EA`):** Luz suave e serena que transmite paz e amplitude.
  - **Verde Templo Enkoji (`--color-moss-500`: `#50643C`, `--color-moss-700`: `#354427`):** Cor principal histórica do templo.
  - **Terra / Madeira Hinoki (`--color-earth-500`: `#806C64`, `--color-earth-100`: `#F3ECE4`):** Cor secundária acolhedora que dialoga com a arquitetura de madeira e a terra da serra.
  - **Zero vermelho:** Nenhuma cor agressiva ou selo quadrado vermelho.

## 2. Princípios de Composição e Ritmo

1. **Uma Obra Contínua:** [AmbientScrollCanvas.tsx](file:///c:/Repos/Enkoji/src/components/experience/AmbientScrollCanvas.tsx) mantém aquarelas de neblina, silhuetas botânicas e contornos da serra fluindo por todo o scroll, sem linhas duras separando seções.
2. **Cada Seção, Uma Linguagem Visual Própria:**
   - **Hero:** Shader WebGL de neblina matinal + Ensō 3D caligráfico em partículas verde-musgo/terra + placa fotográfica orgânica.
   - **Visitação:** Horários abertos em tipografia leve + 2 painéis translúcidos assimétricos sem bordas.
   - **História:** Linha do tempo visual desenhada pelo scroll sobre ilustrações _sumi-e_ de montanhas e bambu.
   - **Missão, Visão e Valores:** Seção dedicada inteira culminando em dois rios horizontais gigantes de palavras guiados pelo scroll (`Amor`, _Espiritualidade_, `Sustentabilidade`, _Quietude_...).
   - **Monges:** Retratos em altura fixa (`h-[500px] sm:h-[520px]`) com folha de biografia animada que desliza internamente sem redimensionar a div pai.
   - **Budismo & Zazen:** Ilustração animada de postura Zazen + ondas de respiração visuais com quase zero texto e sino _rin_ opcional.
   - **Álbum Fotográfico:** Sem título de categoria pesado — apenas legenda sutil e fotografias respirando livremente com Lightbox.
   - **Encerramento:** Uma única ação principal, ícones orgânicos em "pedras de jardim" e mapa sob demanda.
