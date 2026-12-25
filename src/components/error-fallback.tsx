import { useI18n } from '../i18n'

export function ErrorFallback({ error }: { error: Error }) {
  const { lang, t } = useI18n()
  const display = lang === 'en' ? 'font-display tracking-[0.04em]' : 'font-black tracking-tight'

  return (
    <div className="flex min-h-screen items-center justify-center overflow-x-clip bg-paper px-4 py-10 text-ink">
      <div className="relative w-full max-w-md border-[3px] border-ink bg-white p-6 text-center shadow-comic sm:-rotate-1 sm:p-8">
        <div aria-hidden="true" className="halftone absolute -right-6 -top-6 size-24 opacity-[0.07]" />
        <div className="relative mx-auto grid size-14 place-items-center border-2 border-ink bg-ink text-white shadow-comic-sm">
          <span aria-hidden="true" className="font-display text-3xl leading-none">
            !
          </span>
        </div>
        <h1 className={`relative mt-5 text-2xl leading-tight ${display}`}>{t('errorOccurred')}</h1>
        <p className="relative mt-2 break-words font-mono text-xs leading-relaxed text-graphite">{error.message}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="relative mt-6 inline-flex items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 text-sm font-black text-white shadow-comic-sm transition-shadow duration-150 hover:shadow-comic"
        >
          <span aria-hidden="true" className="icon-[ri--refresh-line] size-4" />
          {t('refresh')}
        </button>
      </div>
    </div>
  )
}
