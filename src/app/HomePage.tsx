import { Link } from 'react-router'
import { useLocale, useMessages } from '../i18n'

// M1 の仮のハブ。コーポレートサイトとしての作り込みは M2 で行う
export function HomePage() {
  const m = useMessages().home
  const locale = useLocale()
  const otherLocale = locale === 'ja' ? 'en' : 'ja'

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <span className="font-black tracking-tight">Dark Pattern Inc.</span>
        <Link to={`/${otherLocale}`} className="text-sm text-slate-400 underline">
          {m.otherLocale}
        </Link>
      </header>
      <main className="mx-auto max-w-3xl space-y-12 px-4 py-12">
        <section className="space-y-3">
          <h1 className="text-3xl leading-tight font-black sm:text-5xl">{m.tagline}</h1>
          <p className="text-lg text-slate-400">{m.taglineSub}</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-slate-500">{m.servicesTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="space-y-3 rounded-xl bg-amber-400 p-5 text-stone-900">
              <h3 className="text-2xl font-black italic text-red-700">TrapMart</h3>
              <p className="text-sm">{m.trapmartDescription}</p>
              <Link
                to={`/${locale}/stages/trapmart-buy-one-shirt`}
                className="inline-block rounded-full bg-stone-900 px-5 py-2 font-bold text-white"
              >
                {m.play}
              </Link>
            </article>
            {['NeverLeave+', 'Oversharer', 'CookieMonster', 'FlyCheap'].map((service) => (
              <article key={service} className="space-y-3 rounded-xl border border-slate-800 p-5">
                <h3 className="text-2xl font-black text-slate-600">{service}</h3>
                <p className="text-sm text-slate-600">{m.comingSoon}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
