import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-ink">
      <p className="text-xs tracking-[0.26em] text-moss-500 uppercase">404 · Caminho sereno</p>
      <h1 className="mt-4 font-display text-5xl font-light text-moss-800 sm:text-7xl">
        O silêncio também é <span className="italic text-earth-500">caminho</span>.
      </h1>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
        A página que você procura não foi encontrada. Retorne ao portal principal do Templo Enkoji.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-moss-600 px-8 py-3.5 text-xs font-medium tracking-[0.18em] text-washi uppercase transition hover:bg-moss-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
      >
        Voltar ao Templo
      </Link>
    </main>
  )
}
