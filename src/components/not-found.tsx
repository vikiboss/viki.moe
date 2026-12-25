import { I18nProvider, useI18n } from '../i18n'
import { ErrorBoundary } from './error-boundary'
import { LangSwitch } from './lang-switch'

function NotFoundContent() {
  const { lang, t } = useI18n()
  const display = lang === 'en' ? 'font-display tracking-[0.04em]' : 'font-black tracking-tight'

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halftone absolute -left-16 top-24 size-56 rotate-12 opacity-15" />
        <div className="speedlines absolute -right-24 bottom-10 size-80 opacity-[0.05]" />
      </div>

      <header className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-8 sm:pt-6">
        <span className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-comic-sm -rotate-1">
          VIKI.MOE
        </span>
        <LangSwitch />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
        <div className="relative w-full max-w-xl -rotate-1 border-[3px] border-ink bg-white p-6 text-center shadow-comic-lg sm:p-10">
          <div aria-hidden="true" className="halftone absolute -right-8 -top-8 size-36 rotate-12 opacity-10" />

          <span className="relative inline-block border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
            ERROR / {t('notFoundTitle')}
          </span>
          <h1 className="relative mt-4 font-display text-[clamp(6rem,22vw,11rem)] leading-[0.8] tracking-[0.03em] [text-shadow:6px_6px_0_#c7c7c4]">
            {t('notFoundTitle')}
          </h1>
          <p className={`relative mt-3 text-xl leading-tight sm:text-2xl ${display}`}>{t('notFoundMessage')}</p>
          <p className="relative mt-2 text-sm text-graphite">{t('comicNotFoundLead')}</p>

          <a
            href="/"
            className="relative mt-7 inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-5 py-2.5 text-sm font-black text-white shadow-comic-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-comic"
          >
            <span aria-hidden="true" className="icon-[ri--home-4-fill] size-4" />
            {t('backToHome')}
          </a>
        </div>
      </main>
    </div>
  )
}

export default function NotFoundPage() {
  return (
    <I18nProvider titleKey="notFoundHtmlTitle">
      <ErrorBoundary>
        <NotFoundContent />
      </ErrorBoundary>
    </I18nProvider>
  )
}
