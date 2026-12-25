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

function ChapterTag({ children, inverted = false }: { children: string; inverted?: boolean }) {
  return (
    <span
      className={`inline-block shrink-0 border-2 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
        inverted ? 'border-white text-white' : 'border-ink text-ink'
      }`}
    >
      {children}
    </span>
  )
}

function Hero() {
  const { t } = useI18n()

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-col overflow-hidden border-[3px] border-ink bg-white shadow-comic-lg lg:col-span-8 lg:-rotate-[0.25deg]"
    >
      <div className="relative z-10 flex items-center justify-between gap-3 border-b-[3px] border-ink bg-ink px-4 py-2 text-white sm:px-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">{t('personalProfile')}</span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">FILE #01</span>
      </div>

      <div className="relative flex flex-1 flex-col justify-center gap-8 p-5 sm:p-7 lg:p-8">
        <div aria-hidden="true" className="halftone absolute -right-10 -top-10 size-52 rotate-12 opacity-10" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div className="relative shrink-0 self-start">
            <div aria-hidden="true" className="burst absolute -inset-4 bg-mist" />
            <div aria-hidden="true" className="burst absolute -inset-2 rotate-12 bg-ink/10" />
            <div className="relative -rotate-2 border-[3px] border-ink bg-white p-1.5 shadow-comic">
              <img
                src={siteConfig.avatarUrl}
                alt={t('avatarAlt')}
                width={640}
                height={640}
                loading="eager"
                fetchPriority="high"
                className="block size-32 object-cover sm:size-40 lg:size-44"
              />
            </div>
            <span className="absolute -bottom-3 -right-3 rotate-3 border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] shadow-comic-sm">
              ME
            </span>
            <span
              aria-hidden="true"
              className="burst absolute -right-5 -top-5 grid size-14 rotate-12 bg-ink place-items-center font-display text-xl leading-none tracking-wider text-white"
            >
              HI!
            </span>
          </div>

          <div className="min-w-0">
            <h1
              id="hero-title"
              className="font-display text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.82] tracking-[0.04em] [text-shadow:5px_5px_0_#c7c7c4]"
            >
              VIKI
            </h1>
            <p className="mt-3 inline-block border-[3px] border-ink bg-ink px-2.5 py-1 text-sm font-bold tracking-wide text-white">
              {t('personalTitle')}
            </p>
            <p className="mt-3 max-w-md text-[15px] font-semibold leading-relaxed sm:text-base">{t('comicHello')}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-4 py-2 text-sm font-black text-white shadow-comic-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-comic"
              >
                <span aria-hidden="true" className="icon-[ri--blogger-line] size-4" />
                {t('blog')}
                <span aria-hidden="true" className="icon-[ri--arrow-right-up-line] size-4" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-ink bg-white px-4 py-2 text-sm font-black text-ink shadow-comic-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-mist hover:shadow-comic"
              >
                <span aria-hidden="true" className="icon-[ri--github-fill] size-4" />
                {t('github')}
                <span aria-hidden="true" className="icon-[ri--arrow-right-up-line] size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative ml-1 max-w-sm sm:ml-8">
          <div className="relative -rotate-1 border-[3px] border-ink bg-white px-4 py-3 shadow-comic-sm">
            <span
              aria-hidden="true"
              className="absolute -top-2.5 left-9 size-4 rotate-45 border-l-[3px] border-t-[3px] border-ink bg-white"
            />
            <p className="text-base font-black tracking-tight sm:text-lg">“{t('personalMotto')}”</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 border-t-[3px] border-ink bg-mist px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] sm:px-6">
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
    <nav aria-label={t('comicContents')} className="relative border-[3px] border-ink bg-white p-4 shadow-comic sm:p-5">
      <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink pb-2">
        <span className="font-display text-2xl leading-none tracking-wide">CONTENTS</span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-graphite">
          {t('comicContents')}
        </span>
      </div>
      <ol className="divide-y-2 divide-ink/15">
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`} className="group flex items-center gap-3 py-2.5">
              <span className="font-mono text-[10px] font-bold tracking-wider text-graphite">{chapter.num}</span>
              <span className="text-sm font-black transition-transform group-hover:translate-x-1">
                {t(chapter.labelKey)}
              </span>
              <span
                aria-hidden="true"
                className="icon-[ri--arrow-right-down-line] ml-auto size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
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
      className="group relative flex flex-1 flex-col justify-between gap-6 overflow-hidden border-[3px] border-ink bg-ink p-5 text-white shadow-comic transition-all duration-200 hover:-translate-y-1 hover:shadow-comic-lg sm:p-6 lg:rotate-[0.6deg] lg:hover:rotate-0"
    >
      <div aria-hidden="true" className="halftone-light absolute -right-8 -top-8 size-40 rotate-12 opacity-25" />

      <div className="relative">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
          {t('comicIssue')} / WRITE
        </span>
        <h2 className={`mt-2 text-4xl leading-none sm:text-5xl ${display}`}>{t('blog')}</h2>
        <p className="mt-3 max-w-xs text-sm font-medium leading-relaxed text-white/70">{t('comicBlogTagline')}</p>
      </div>

      <div className="relative flex items-end justify-between gap-4">
        <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-white/60">blog.viki.moe</span>
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center border-2 border-white bg-white text-ink transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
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
    <section id="about" aria-labelledby="about-title" className="mt-12 scroll-mt-6 sm:mt-16">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <article className="relative overflow-hidden border-[3px] border-ink bg-white p-5 shadow-comic sm:p-7 lg:col-span-7 lg:-rotate-[0.3deg]">
          <div aria-hidden="true" className="halftone absolute -bottom-8 -right-8 size-40 rotate-12 opacity-10" />

          <div className="relative flex flex-wrap items-center gap-3">
            <ChapterTag>CH.01</ChapterTag>
            <h2 id="about-title" className={`text-3xl leading-none sm:text-4xl ${display}`}>
              {t('comicAbout')}
            </h2>
          </div>

          <div className="relative mt-5 space-y-4 text-[15px] leading-7 text-graphite sm:text-base">
            <p>{t('comicBio1')}</p>
            <p>{t('comicBio2')}</p>
          </div>
        </article>

        <aside className="relative overflow-hidden border-[3px] border-ink bg-mist p-5 shadow-comic sm:p-6 lg:col-span-5 lg:rotate-[0.4deg]">
          <div className="flex items-center gap-3 border-b-[3px] border-ink pb-3">
            <span className="grid size-8 shrink-0 place-items-center border-2 border-ink bg-white">
              <span aria-hidden="true" className="icon-[ri--id-card-fill] size-4" />
            </span>
            <h2 className={`text-xl leading-none sm:text-2xl ${display}`}>{t('comicProfile')}</h2>
          </div>
          <dl className="divide-y-2 divide-ink/15">
            {profileRows.map((row) => (
              <div key={row.labelKey} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4">
                <dt className="w-14 shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-graphite">
                  {t(row.labelKey)}
                </dt>
                <dd className="text-sm font-bold leading-snug">{t(row.valueKey)}</dd>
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
  const display = useDisplayClass()

  return (
    <section id="life" aria-labelledby="life-title" className="mt-12 scroll-mt-6 sm:mt-16">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <header className="relative flex flex-col justify-between overflow-hidden border-[3px] border-ink bg-ink p-5 text-white shadow-comic sm:p-6 lg:col-span-4 lg:rotate-[0.4deg]">
          <div aria-hidden="true" className="halftone-light absolute -right-8 -top-8 size-36 rotate-12 opacity-25" />
          <div aria-hidden="true" className="burst absolute -bottom-8 -right-6 size-28 bg-white/10" />

          <div className="relative">
            <ChapterTag inverted>CH.02</ChapterTag>
            <h2 id="life-title" className={`mt-4 text-4xl leading-none sm:text-5xl ${display}`}>
              {t('comicLife')}
            </h2>
            <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-white/70">{t('comicLifeIntro')}</p>
          </div>

          <p className="relative mt-8 font-mono text-[10px] font-bold uppercase leading-relaxed tracking-[0.18em] text-white/45">
            GAME / CATS / TRAVEL / MUSIC / MOVIES
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:gap-6">
          {lifeItems.map((item, index) => (
            <article
              key={item.titleKey}
              className={`relative flex flex-col justify-between gap-4 border-[3px] border-ink p-4 shadow-comic sm:p-5 ${
                index % 2 === 0 ? 'bg-white sm:-rotate-[0.35deg]' : 'bg-mist sm:rotate-[0.35deg]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-10 shrink-0 place-items-center border-2 border-ink bg-paper">
                  <span aria-hidden="true" className={`${item.icon} size-5`} />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-graphite">
                  {item.index}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-black">{t(item.titleKey)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-graphite">{t(item.bodyKey)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const { t } = useI18n()
  const display = useDisplayClass()

  return (
    <section id="projects" aria-labelledby="projects-title" className="mt-12 scroll-mt-6 sm:mt-16">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <a
          href={featuredProject.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between gap-8 overflow-hidden border-[3px] border-ink bg-ink p-5 text-white shadow-comic transition-all duration-200 hover:-translate-y-1 hover:shadow-comic-lg sm:p-7 lg:col-span-5 lg:-rotate-[0.5deg] lg:hover:rotate-0"
        >
          <div aria-hidden="true" className="halftone-light absolute -left-10 -top-10 size-44 rotate-12 opacity-20" />

          <div className="relative flex items-center justify-between gap-3">
            <ChapterTag inverted>CH.03</ChapterTag>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              {t('comicFeatured')}
            </span>
          </div>

          <div className="relative">
            <div className="flex flex-wrap items-end gap-4">
              <span className="font-display text-[clamp(5.5rem,11vw,8.5rem)] leading-[0.78] tracking-[0.03em]">
                {featuredProject.name}
              </span>
              <span className="burst mb-2 inline-flex size-24 rotate-6 items-center justify-center bg-white font-mono text-[11px] font-black text-ink sm:size-28">
                <span className="flex items-center gap-1">
                  <span aria-hidden="true" className="icon-[ri--star-fill] size-3.5" />
                  {featuredProject.stars}
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-white/70">
              {t('comicFeatured60sDesc')}
            </p>
          </div>

          <div className="relative flex items-end justify-between gap-4">
            <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-white/60">
              {featuredProject.url.replace('https://', '')}
            </span>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center border-2 border-white bg-white text-ink transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
            >
              <span className="icon-[ri--arrow-right-up-line] size-5" />
            </span>
          </div>
        </a>

        <div className="relative flex flex-col overflow-hidden border-[3px] border-ink bg-white shadow-comic lg:col-span-7 lg:rotate-[0.3deg]">
          <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <ChapterTag>CH.03</ChapterTag>
              <h2 id="projects-title" className={`text-2xl leading-none sm:text-3xl ${display}`}>
                {t('projects')}
              </h2>
            </div>
            <span aria-hidden="true" className="font-display text-2xl leading-none tracking-wide text-ash">
              OSS
            </span>
          </div>

          <ul className="flex flex-1 flex-col divide-y-2 divide-ink/15">
            {featuredProjects.map((project, index) => (
              <li key={project.name} className="flex flex-1">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-ink hover:text-white sm:px-5"
                >
                  <span className="w-5 shrink-0 font-mono text-[10px] font-bold text-graphite group-hover:text-white/50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-black sm:text-base">{project.name}</span>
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
            className="group flex items-center justify-between gap-3 border-t-[3px] border-ink bg-mist px-4 py-3 transition-colors duration-150 hover:bg-ink hover:text-white sm:px-5"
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
  const display = useDisplayClass()

  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-12 scroll-mt-6 sm:mt-16">
      <div className="relative overflow-hidden border-[3px] border-ink bg-white p-5 shadow-comic sm:p-7 lg:rotate-[0.2deg]">
        <div aria-hidden="true" className="halftone absolute -bottom-10 -right-10 size-48 rotate-12 opacity-10" />

        <div className="relative grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <ChapterTag>CH.04</ChapterTag>
              <h2 id="contact-title" className={`text-3xl leading-none sm:text-4xl ${display}`}>
                {t('comicContact')}
              </h2>
            </div>

            <div className="relative mt-5 inline-block max-w-lg">
              <div className="relative -rotate-[0.8deg] border-[3px] border-ink bg-mist px-4 py-3 shadow-comic-sm">
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2.5 right-8 size-4 rotate-45 border-b-[3px] border-r-[3px] border-ink bg-mist"
                />
                <p className="text-base font-bold leading-relaxed">{t('comicContactText')}</p>
              </div>
            </div>
          </div>

          <ul className="divide-y-2 divide-ink/15 border-[3px] border-ink bg-white lg:col-span-5">
            {socialLinks.map((link) => {
              const external = !link.url.startsWith('mailto:')
              return (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-ink hover:text-white"
                  >
                    <span className="grid size-9 shrink-0 place-items-center border-2 border-ink bg-paper text-ink">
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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halftone absolute -left-16 top-28 size-56 rotate-12 opacity-15" />
        <div className="speedlines absolute -right-24 top-[28rem] size-80 opacity-[0.05]" />
        <div className="halftone absolute -bottom-16 left-1/4 size-72 opacity-10" />
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none fixed left-3 top-1/2 hidden -translate-y-1/2 rotate-180 font-mono text-[10px] font-bold uppercase tracking-[0.35em] text-graphite [writing-mode:vertical-rl] 2xl:block"
      >
        VIKI.MOE — ISSUE 01 — PERSONAL SITE
      </span>

      <header className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-8 sm:pt-6">
        <div className="flex items-center gap-2">
          <span className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-comic-sm -rotate-1">
            VIKI.MOE
          </span>
          <span className="hidden border-2 border-ink bg-mist px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] sm:inline-block">
            {t('comicIssue')}
          </span>
        </div>
        <LangSwitch />
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1360px] px-4 pb-4 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Hero />
          <aside className="flex flex-col gap-5 lg:col-span-4 lg:gap-6">
            <ContentsPanel />
            <BlogPanel />
          </aside>
        </div>

        <AboutSection />
        <LifeSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col gap-2 px-4 pb-8 pt-10 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-graphite sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© 2019–2026 VIKI</span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="icon-[ri--newspaper-line] size-3.5" />
          {t('comicIssue')} / PAGE 01
        </span>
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
