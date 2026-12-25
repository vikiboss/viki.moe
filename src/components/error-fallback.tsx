import { useI18n } from '../i18n'

export function ErrorFallback({ error }: { error: Error }) {
  const { lang, t } = useI18n()
  const display = lang === 'en' ? 'font-display tracking-[0.04em]' : 'font-black tracking-tight'

  return (
    <div className="flex min-h-screen items-center justify-center overflow-x-clip bg-paper px-4 py-10 text-ink">
      <div className="relative w-full max-w-md -rotate-1 border-[3px] border-ink bg-white p-6 text-center shadow-comic-lg sm:p-8">
        <div aria-hidden="true" className="halftone absolute -right-6 -top-6 size-28 rotate-12 opacity-10" />
        <div className="relative mx-auto grid size-16 rotate-3 place-items-center border-[3px] border-ink bg-ink text-white shadow-comic-sm">
          <span aria-hidden="true" className="font-display text-4xl leading-none">
            !
          </span>
        </div>
        <h1 className={`relative mt-5 text-2xl leading-tight ${display}`}>{t('errorOccurred')}</h1>
        <p className="relative mt-2 break-words font-mono text-xs leading-relaxed text-graphite">{error.message}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="relative mt-6 inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-5 py-2.5 text-sm font-black text-white shadow-comic-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-comic"
        >
          <span aria-hidden="true" className="icon-[ri--refresh-line] size-4" />
          {t('refresh')}
        </button>
      </div>
    </div>
  )
}
