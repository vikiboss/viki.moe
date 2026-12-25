import { I18nProvider, useI18n, type TranslationKey } from '../i18n'
import { SITE_CONFIG } from '../constants'
import { featuredProject, featuredProjects, siteConfig, socialLinks } from '../config'
import { ErrorBoundary } from './error-boundary'
import { LangSwitch } from './lang-switch'

const chapters: { id: string; num: string; labelKey: TranslationKey }[] = [
  { id: 'about', num: '01', labelKey: 'comicAbout' },
  { id: 'life', num: '02', labelKey: 'comicLife' },
  { id: 'projects', num: '03', labelKey: 'projects' },
  { id: 'contact', num: '04', labelKey: 'comicContact' },
]

const profileRows: { labelKey: TranslationKey; valueKey: TranslationKey }[] = [
  { labelKey: 'comicProfileOriginLabel', valueKey: 'comicProfileOrigin' },
  { labelKey: 'comicProfileJourneyLabel', valueKey: 'comicProfileJourney' },
  { labelKey: 'comicProfileStackLabel', valueKey: 'comicProfileStack' },
  { labelKey: 'comicProfileNowLabel', valueKey: 'comicProfileNow' },
]

const lifeItems: { index: string; icon: string; titleKey: TranslationKey; bodyKey: TranslationKey }[] = [
  {
    index: 'A',
    icon: 'icon-[ph--game-controller-fill]',
    titleKey: 'comicLifeGameTitle',
    bodyKey: 'comicLifeGameBody',
  },
  {
    index: 'B',
    icon: 'icon-[mdi--cat]',
    titleKey: 'comicLifeCatsTitle',
    bodyKey: 'comicLifeCatsBody',
  },
  {
    index: 'C',
    icon: 'icon-[ph--airplane-tilt-fill]',
    titleKey: 'comicLifeTravelTitle',
    bodyKey: 'comicLifeTravelBody',
  },
  {
    index: 'D',
    icon: 'icon-[ri--music-2-fill]',
    titleKey: 'comicLifeMusicTitle',
    bodyKey: 'comicLifeMusicBody',
  },
]

function useDisplayClass() {
  const { lang } = useI18n()
  return lang === 'en' ? 'font-display tracking-[0.04em]' : 'font-black tracking-tight'
}

function SectionHeader({
  chapter,
  titleId,
  titleKey,
}: {
  chapter: string
  titleId: string
  titleKey: TranslationKey
}) {
  const { t } = useI18n()
  const display = useDisplayClass()

  return (
    <header className="relative mb-6 flex items-end sm:mb-8">
      <span aria-hidden="true" className="font-display text-6xl leading-[0.75] tracking-wide text-ink/15 sm:text-7xl">
        {chapter}
      </span>
      <h2 id={titleId} className={`relative -ml-7 pb-1 text-3xl leading-none sm:-ml-9 sm:text-4xl ${display}`}>
        {t(titleKey)}
      </h2>
    </header>
  )
}

function Hero() {
  const { t } = useI18n()

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-col overflow-hidden border-[3px] border-ink bg-white shadow-comic-lg lg:col-span-8 lg:-rotate-[0.35deg]"
    >
      <div className="relative z-10 flex items-center justify-between gap-3 border-b-2 border-ink bg-ink px-5 py-2 text-white sm:px-7">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">{t('personalProfile')}</span>
        <span className="font-display text-base leading-none tracking-wide text-white/65">FILE #01</span>
      </div>

      <div className="relative flex flex-1 flex-col justify-center gap-8 p-6 sm:p-9 lg:p-11">
        <div aria-hidden="true" className="halftone absolute -right-10 -top-10 size-48 opacity-[0.06]" />

        <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-9">
          <div className="relative mt-2 shrink-0 self-start">
            <div aria-hidden="true" className="focus-lines absolute -inset-8 opacity-20" />
            <div aria-hidden="true" className="absolute -left-3 -top-3 size-full border-2 border-ink/15 bg-mist" />
            <div className="relative -rotate-2 border-[3px] border-ink bg-white p-1.5 shadow-comic">
              <img
                src={siteConfig.avatarUrl}
                alt={t('avatarAlt')}
                width={640}
                height={640}
                loading="eager"
                fetchPriority="high"
                className="block size-28 object-cover sm:size-36 lg:size-40"
              />
            </div>
            <span className="absolute -left-3 -top-5 z-10 -rotate-3 border-2 border-ink bg-white px-2 py-0.5 font-display text-lg leading-none tracking-wide shadow-comic-sm">
              Hi!
              <span
                aria-hidden="true"
                className="absolute -bottom-[6px] right-2 size-2.5 rotate-45 border-b-2 border-r-2 border-ink bg-white"
              />
            </span>
            <span className="absolute -bottom-2 -right-2 z-10 rotate-2 border-2 border-ink bg-white px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] shadow-comic-sm">
              ME
            </span>
          </div>

          <div className="min-w-0">
            <h1
              id="hero-title"
              className="font-black text-[clamp(3.5rem,7.5vw,6rem)] leading-[0.9] tracking-[-0.04em] [text-shadow:4px_4px_0_#dededa]"
            >
              {t('personalName')}
            </h1>
            <p className="mt-4 inline-block border-2 border-ink bg-ink px-3 py-1 text-sm font-bold tracking-wide text-white">
              {t('personalTitle')}
            </p>
            <p className="mt-4 max-w-md text-base font-semibold leading-relaxed">{t('comicHello')}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 text-sm font-black text-white shadow-comic-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-comic"
              >
                <span aria-hidden="true" className="icon-[ri--blogger-line] size-4" />
                {t('blog')}
                <span aria-hidden="true" className="icon-[ri--arrow-right-up-line] size-4" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-ink bg-white px-5 py-2.5 text-sm font-black text-ink shadow-comic-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-mist hover:shadow-comic"
              >
                <span aria-hidden="true" className="icon-[ri--github-fill] size-4" />
                {t('github')}
                <span aria-hidden="true" className="icon-[ri--arrow-right-up-line] size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative max-w-sm sm:ml-9">
          <div className="relative border-2 border-ink bg-white px-4 py-3 shadow-comic-sm">
            <span
              aria-hidden="true"
              className="absolute -top-[7px] left-8 size-3 rotate-45 border-l-2 border-t-2 border-ink bg-white"
            />
            <p className="text-base font-black tracking-tight">“{t('personalMotto')}”</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 border-t-2 border-ink bg-mist px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] sm:px-7">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="icon-[ri--map-pin-2-fill] size-3.5" />
          {t('comicLocation')}
        </span>
        <span>PAGE 01</span>
      </div>
    </section>
  )
}

function ContentsPanel() {
  const { t } = useI18n()

  return (
    <nav
      aria-label={t('comicContents')}
      className="relative border-[3px] border-ink bg-white p-5 shadow-comic sm:p-6 lg:-rotate-[0.25deg]"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink pb-3">
        <span className="font-display text-2xl leading-none tracking-wide">CONTENTS</span>
        <span className="text-xs font-black text-graphite">{t('comicContents')}</span>
      </div>
      <ol className="divide-y divide-ink/10">
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`} className="group flex items-center gap-3 py-3">
              <span className="w-6 font-display text-base leading-none text-graphite">{chapter.num}</span>
              <span className="text-sm font-black decoration-2 underline-offset-4 group-hover:underline">
                {t(chapter.labelKey)}
              </span>
              <span aria-hidden="true" className="min-w-4 flex-1 border-b border-dotted border-ink/25" />
              <span
                aria-hidden="true"
                className="icon-[ri--arrow-right-down-line] size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function BlogPanel() {
  const { t } = useI18n()
  const display = useDisplayClass()

  return (
    <a
      href={SITE_CONFIG.blog}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-1 flex-col justify-between gap-8 overflow-hidden border-[3px] border-ink bg-ink p-6 text-white shadow-comic transition-shadow duration-200 hover:shadow-comic-lg sm:p-7 lg:rotate-[0.4deg]"
    >
      <div aria-hidden="true" className="halftone-light absolute -right-8 -top-8 size-36 opacity-[0.12]" />

      <div className="relative">
        <span className="inline-block border border-white/50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
          {t('comicIssue')}
        </span>
        <h2 className={`mt-4 text-3xl leading-none sm:text-4xl ${display}`}>{t('blog')}</h2>
        <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-white/70">{t('comicBlogTagline')}</p>
      </div>

      <div className="relative flex items-end justify-between gap-4">
        <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-white/60">blog.viki.moe</span>
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center border-2 border-white/80 bg-white text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          <span className="icon-[ri--arrow-right-up-line] size-5" />
        </span>
      </div>
    </a>
  )
}

function AboutSection() {
  const { t } = useI18n()
  const display = useDisplayClass()

  return (
    <section id="about" aria-labelledby="about-title" className="mt-16 scroll-mt-8 sm:mt-24">
      <SectionHeader chapter="01" titleId="about-title" titleKey="comicAbout" />

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <article className="relative border-[3px] border-ink bg-white p-6 shadow-comic sm:p-9 lg:col-span-7">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="halftone absolute -bottom-10 -right-10 size-40 opacity-[0.06]" />
          </div>
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-10 h-5 w-16 -rotate-3 border border-ink/20 bg-mist/90"
          />

          <div className="relative max-w-prose space-y-5 text-[15px] leading-8 sm:text-base">
            <p className="font-medium text-ink">{t('comicBio1')}</p>
            <p className="text-graphite">{t('comicBio2')}</p>
          </div>
        </article>

        <aside className="relative z-10 overflow-hidden border-[3px] border-ink bg-white shadow-comic lg:col-span-5 lg:-ml-10 lg:mt-10 lg:rotate-[0.5deg]">
          <div className="flex items-center gap-2.5 border-b-2 border-ink bg-ink px-5 py-3 text-white">
            <span aria-hidden="true" className="icon-[ri--id-card-fill] size-4 text-white/80" />
            <h3 className={`text-lg leading-none ${display}`}>{t('comicProfile')}</h3>
          </div>
          <dl className="divide-y divide-ink/10 px-5 sm:px-6">
            {profileRows.map((row) => (
              <div key={row.labelKey} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-4">
                <dt className="w-14 shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-graphite">
                  {t(row.labelKey)}
                </dt>
                <dd className="text-sm font-bold leading-relaxed">{t(row.valueKey)}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}

function LifeSection() {
  const { t } = useI18n()

  return (
    <section id="life" aria-labelledby="life-title" className="mt-16 scroll-mt-8 sm:mt-24">
      <SectionHeader chapter="02" titleId="life-title" titleKey="comicLife" />

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative flex flex-col justify-between gap-10 overflow-hidden border-[3px] border-ink bg-ink p-6 text-white shadow-comic sm:p-8 lg:col-span-4 lg:-rotate-[0.4deg]">
          <div aria-hidden="true" className="halftone-light absolute -right-8 -top-8 size-36 opacity-[0.12]" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 right-3 font-display text-8xl leading-none text-white/10"
          >
            02
          </span>

          <p className="relative text-xl font-black leading-relaxed sm:text-2xl">{t('comicLifeIntro')}</p>
          <span aria-hidden="true" className="relative inline-flex h-1.5 w-12 bg-white/60" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {lifeItems.map((item, index) => {
            const inverted = index === 1
            const tone = inverted ? 'bg-ink text-white' : index === 2 ? 'bg-mist' : 'bg-white'
            const layout = [
              'sm:-rotate-[0.4deg]',
              'sm:mt-8 sm:rotate-[0.5deg]',
              'sm:rotate-[0.3deg]',
              'sm:mt-8 sm:-rotate-[0.5deg]',
            ][index]

            return (
              <article
                key={item.titleKey}
                className={`relative flex flex-col justify-between gap-6 overflow-hidden border-[3px] border-ink p-5 shadow-comic-sm transition-shadow duration-150 hover:shadow-comic sm:p-6 ${tone} ${layout}`}
              >
                {inverted && (
                  <div aria-hidden="true" className="halftone-light absolute -right-6 -top-6 size-28 opacity-[0.1]" />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute right-4 top-2 font-display text-5xl leading-none ${
                    inverted ? 'text-white/15' : 'text-ink/10'
                  }`}
                >
                  {item.index}
                </span>

                <span
                  className={`relative grid size-10 shrink-0 place-items-center border-2 ${
                    inverted ? 'border-white/70 bg-white/10' : 'border-ink bg-paper'
                  }`}
                >
                  <span aria-hidden="true" className={`${item.icon} size-5`} />
                </span>

                <div className="relative">
                  <h3 className="text-xl font-black">{t(item.titleKey)}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${inverted ? 'text-white/65' : 'text-graphite'}`}>
                    {t(item.bodyKey)}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const { t } = useI18n()

  return (
    <section id="projects" aria-labelledby="projects-title" className="mt-16 scroll-mt-8 sm:mt-24">
      <SectionHeader chapter="03" titleId="projects-title" titleKey="projects" />

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <a
          href={featuredProject.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between gap-10 overflow-hidden border-[3px] border-ink bg-ink p-6 text-white shadow-comic transition-shadow duration-200 hover:shadow-comic-lg sm:p-9 lg:col-span-5 lg:-rotate-[0.5deg]"
        >
          <div aria-hidden="true" className="halftone-light absolute -left-10 -top-10 size-40 opacity-[0.1]" />

          <span className="relative inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
            <span aria-hidden="true" className="h-px w-6 bg-white/40" />
            {t('comicFeatured')}
          </span>

          <div className="relative">
            <div className="flex flex-wrap items-end gap-4">
              <span className="font-display text-[clamp(4.5rem,9vw,7rem)] leading-[0.8] tracking-[0.03em] [text-shadow:4px_4px_0_rgba(255,255,255,0.16)]">
                {featuredProject.name}
              </span>
              <span className="mb-2 inline-flex items-center gap-1.5 border-2 border-white/60 px-2.5 py-1 font-mono text-[11px] font-black">
                <span aria-hidden="true" className="icon-[ri--star-fill] size-3.5" />
                {featuredProject.stars}
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm font-medium leading-relaxed text-white/70 sm:text-base">
              {t('comicFeatured60sDesc')}
            </p>
          </div>

          <div className="relative flex items-end justify-between gap-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-white/55">
              {featuredProject.url.replace('https://', '')}
            </span>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center border-2 border-white/80 bg-white text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <span className="icon-[ri--arrow-right-up-line] size-5" />
            </span>
          </div>
        </a>

        <div className="relative flex flex-col overflow-hidden border-[3px] border-ink bg-white shadow-comic lg:col-span-7 lg:mt-6 lg:rotate-[0.35deg]">
          <ul className="flex flex-1 flex-col divide-y divide-ink/10">
            {featuredProjects.map((project, index) => (
              <li key={project.name} className="flex flex-1">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center gap-3 px-5 py-3.5 transition-colors duration-150 hover:bg-ink hover:text-white sm:px-6"
                >
                  <span className="w-5 shrink-0 font-display text-sm leading-none text-graphite group-hover:text-white/50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-black sm:text-[15px]">{project.name}</span>
                  <span className="hidden shrink-0 border border-current px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-graphite group-hover:text-white/70 sm:inline-block">
                    {t(project.categoryKey)}
                  </span>
                  <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold tabular-nums">
                    <span aria-hidden="true" className="icon-[ri--star-fill] size-3.5" />
                    {project.stars}
                  </span>
                  <span
                    aria-hidden="true"
                    className="icon-[ri--arrow-right-up-line] size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={SITE_CONFIG.projects}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 border-t-2 border-ink bg-mist px-5 py-3.5 transition-colors duration-150 hover:bg-ink hover:text-white sm:px-6"
          >
            <span className="flex items-center gap-2 text-sm font-black">
              <span aria-hidden="true" className="icon-[ri--github-fill] size-5" />
              {t('comicMoreProjects')}
            </span>
            <span className="hidden font-mono text-[10px] font-bold tracking-[0.08em] sm:inline">
              github.com/vikiboss
            </span>
            <span aria-hidden="true" className="icon-[ri--arrow-right-line] size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const { t } = useI18n()

  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-16 scroll-mt-8 sm:mt-24">
      <SectionHeader chapter="04" titleId="contact-title" titleKey="comicContact" />

      <div className="relative overflow-hidden border-[3px] border-ink bg-white p-6 shadow-comic sm:p-9">
        <div aria-hidden="true" className="halftone absolute -bottom-10 -right-10 size-44 opacity-[0.06]" />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="relative max-w-lg -rotate-1">
              <div className="relative border-2 border-ink bg-mist px-5 py-4 shadow-comic-sm">
                <p className="text-[15px] font-bold leading-8 sm:text-base">{t('comicContactText')}</p>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[7px] left-8 size-3 rotate-45 border-b-2 border-r-2 border-ink bg-mist"
                />
              </div>
            </div>
          </div>

          <ul className="divide-y divide-ink/10 border-2 border-ink bg-white lg:col-span-5 lg:rotate-[0.35deg]">
            {socialLinks.map((link) => {
              const external = !link.url.startsWith('mailto:')
              return (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-ink hover:text-white sm:px-5"
                  >
                    <span className="grid size-9 shrink-0 place-items-center border border-ink bg-paper text-ink">
                      <span aria-hidden="true" className={`${link.icon} size-4`} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-black">{t(link.name)}</span>
                      <span className="block truncate font-mono text-[11px] text-graphite group-hover:text-white/70">
                        {link.account}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="icon-[ri--arrow-right-up-line] size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function HomeContent() {
  const { t } = useI18n()

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-multiply" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halftone absolute -left-14 top-24 size-52 opacity-[0.06]" />
      </div>

      <header className="relative z-20 mx-auto flex w-full max-w-[1080px] items-center justify-between gap-3 px-4 pb-4 pt-6 sm:px-6 sm:pt-8">
        <div className="flex items-center gap-2">
          <span className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.06em] shadow-comic-sm -rotate-1">
            Viki.moe
          </span>
          <span className="hidden border border-ink/30 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-graphite sm:inline-block">
            {t('comicIssue')}
          </span>
        </div>
        <LangSwitch />
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1080px] px-4 pb-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Hero />
          <aside className="flex flex-col gap-6 lg:col-span-4 lg:gap-8">
            <ContentsPanel />
            <BlogPanel />
          </aside>
        </div>

        <AboutSection />
        <LifeSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 mx-auto w-full max-w-[1080px] px-4 pb-12 pt-16 sm:px-6">
        <div className="flex flex-col gap-2 border-t border-ink/15 pt-6 font-mono text-[10px] font-bold tracking-[0.1em] text-graphite sm:flex-row sm:items-center sm:justify-between">
          <span>© 2019–2026 Viki</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="icon-[ri--newspaper-line] size-3.5" />
            {t('comicIssue')} / PAGE 01
          </span>
        </div>
      </footer>
    </div>
  )
}

export default function HomePage() {
  return (
    <I18nProvider>
      <ErrorBoundary>
        <HomeContent />
      </ErrorBoundary>
    </I18nProvider>
  )
}
