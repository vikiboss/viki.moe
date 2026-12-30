import { useI18n } from '../i18n'
import type { Language } from '../types'

const options: { value: Language; label: string; ariaKey: 'chinese' | 'english' }[] = [
  { value: 'zh', label: '中', ariaKey: 'chinese' },
  { value: 'en', label: 'EN', ariaKey: 'english' },
]

export function LangSwitch() {
  const { lang, setLang, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t('language')}
      className="flex shrink-0 items-center border-2 border-ink bg-white p-0.5 shadow-comic-sm"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLang(option.value)}
          aria-pressed={lang === option.value}
          aria-label={t(option.ariaKey)}
          className={`cursor-pointer px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] transition-colors duration-150 ${
            lang === option.value ? 'bg-ink text-white' : 'text-ink hover:bg-mist'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
