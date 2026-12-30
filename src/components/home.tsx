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

const lifeItems: { icon: string; titleKey: TranslationKey; bodyKey: TranslationKey }[] = [
  {
    icon: 'icon-[ph--game-controller-fill]',
    titleKey: 'comicLifeGameTitle',
    bodyKey: 'comicLifeGameBody',
  },
  {
    icon: 'icon-[mdi--cat]',
    titleKey: 'comicLifeCatsTitle',
    bodyKey: 'comicLifeCatsBody',
  },
  {
    icon: 'icon-[ph--airplane-tilt-fill]',
    titleKey: 'comicLifeTravelTitle',
    bodyKey: 'comicLifeTravelBody',
  },
  {
    icon: 'icon-[ri--music-2-fill]',
    titleKey: 'comicLifeMusicTitle',
    bodyKey: 'comicLifeMusicBody',
  },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="icon-[ri--arrow-right-up-line] size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  )
}

function Masthead() {
  const { t } = useI18n()
  return (
    <header className="masthead">
      <a href="#top" className="group flex items-center gap-2 font-display text-4xl tracking-wide">
        <svg aria-hidden="true" viewBox="0 0 52 40" width="46" className="transition-transform group-hover:-rotate-6">
          <path d="M6 22 7 2 19 10Q26 8 33 10L45 2 46 22C51 45 1 45 6 22Z" />
          <path d="m1 21 9 3m-9 6 9-2m41-7-9 3m9 6-9-2" stroke="currentColor" strokeWidth="2.5" />
          <g fill="white">
            <ellipse cx="18" cy="23" rx="3" ry="5" />
            <ellipse cx="34" cy="23" rx="3" ry="5" />
            <path d="M23 28h6l-3 3z" />
          </g>
        </svg>
        Viki.moe
      </a>
      <nav aria-label={t('comicContents')} className="flex justify-between gap-3 sm:gap-6 lg:gap-9">
        {chapters.map(({ id, num, labelKey }) => (
          <a
            key={id}
            href={'#' + id}
            className="flex items-baseline gap-1.5 py-2 text-sm font-bold hover:underline underline-offset-4"
          >
            <span aria-hidden="true" className="font-display text-base tracking-wide text-graphite max-[360px]:hidden">
              {num}
            </span>
            {t(labelKey)}
          </a>
        ))}
      </nav>
      <LangSwitch />
    </header>
  )
}

function Cover() {
  const { t } = useI18n()
  return (
    <section className="cover" aria-labelledby="name">
      <img className="skyline" src="/chengdu.webp" alt={t('coverAlt')} fetchPriority="high" />
      <div className="cover-copy relative z-10">
        <div className="flex items-center gap-6 sm:gap-8">
          <div className="relative border-[3px] bg-white p-1 shadow-comic -rotate-[0.5deg]">
            <img
              src={siteConfig.avatarUrl}
              alt={t('avatarAlt')}
              width="192"
              height="192"
              className="size-20 object-cover [object-view-box:inset(5%)] sm:size-24"
            />
            <span className="hello font-display">Hi!</span>
          </div>
          <h1 id="name" className="relative font-black leading-none tracking-[-0.035em]">
            {t('personalName')}
            <svg aria-hidden="true" className="absolute -right-9 top-0 w-8" viewBox="0 0 38 40">
              <path d="M1 21 6 0l6 2-9 20zm9 5L30 6l4 6-22 16zm5 8 22-5v6l-22 2z" />
            </svg>
          </h1>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="bg-ink px-2.5 py-1 font-mono text-sm font-bold text-white">{t('personalTitle')}</p>
          <p className="flex items-center gap-1 text-sm font-semibold">
            <span aria-hidden="true" className="icon-[ri--map-pin-2-line] size-4" />
            {t('comicLocation')}
          </p>
        </div>
        <p className="mt-4 text-base font-medium text-pretty lg:text-lg">{t('comicHello')}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a className="group action bg-ink text-white" href={SITE_CONFIG.blog} {...external}>
            <span aria-hidden="true" className="icon-[ri--quill-pen-fill] size-5" />
            {t('blog')}
            <Arrow />
          </a>
          <a className="group action bg-white" href={SITE_CONFIG.github} {...external}>
            <span aria-hidden="true" className="icon-[ri--github-fill] size-5" />
            GitHub
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

function Chapter({ index, children }: { index: number; children: React.ReactNode }) {
  const { t } = useI18n()
  const { id, labelKey, num } = chapters[index]
  return (
    <section id={id} aria-labelledby={id + '-title'} className="chapter">
      <h2 id={id + '-title'} className="flex items-center gap-4 text-3xl font-black">
        <span aria-hidden="true" className="chapter-number font-display">
          {num}
        </span>
        {t(labelKey)}
        <span className="chapter-rule" aria-hidden="true" />
      </h2>
      {children}
    </section>
  )
}

function About() {
  const { t } = useI18n()
  return (
    <Chapter index={0}>
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <div className="space-y-4 leading-[2] tracking-[0.015em]">
          <p>{t('comicBio1')}</p>
          <p>{t('comicBio2')}</p>
        </div>
        <aside className="relative self-start rotate-[0.4deg] border-[3px] bg-white shadow-comic">
          <h3 className="flex items-center gap-2 bg-ink px-4 py-2 font-bold text-white">
            <span aria-hidden="true" className="icon-[ri--contacts-book-2-line] size-5" />
            {t('comicProfile')}
            <span aria-hidden="true" className="barcode ml-auto" />
          </h3>
          <dl className="px-4 py-1">
            {profileRows.map(({ labelKey, valueKey }) => (
              <div key={labelKey} className="flex gap-4 border-b border-dashed border-ash py-2.5 text-sm last:border-0">
                <dt className="min-w-14 shrink-0 font-bold">{t(labelKey)}</dt>
                <dd>{t(valueKey)}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Chapter>
  )
}

function Life() {
  const { t } = useI18n()
  return (
    <Chapter index={1}>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <figure className="relative -rotate-[0.4deg] self-start border-[3px] bg-white shadow-comic">
          <img src="/desk.webp" alt="" loading="lazy" width="900" height="600" className="w-full" />
          <figcaption className="absolute bottom-3 left-3 mr-3 border-2 bg-white px-3 py-1.5 text-sm font-bold">
            {t('comicLifeIntro')}
          </figcaption>
        </figure>
        <div className="flex flex-col justify-between gap-5">
          {lifeItems.map(({ icon, titleKey, bodyKey }) => (
            <div key={titleKey} className="flex gap-4">
              <span aria-hidden="true" className={icon + ' size-7 shrink-0'} />
              <div>
                <h3 className="text-lg font-black">{t(titleKey)}</h3>
                <p className="mt-1 text-sm leading-6 text-graphite">{t(bodyKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <a
        href={SITE_CONFIG.blog}
        {...external}
        className="group mt-8 inline-flex items-center gap-2 font-bold underline underline-offset-4"
      >
        <span aria-hidden="true" className="icon-[ri--quill-pen-fill] size-5 shrink-0" />
        {t('comicBlogTagline')}
        <Arrow />
      </a>
    </Chapter>
  )
}

function Projects() {
  const { t } = useI18n()
  return (
    <Chapter index={2}>
      <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <a
          href={featuredProject.url}
          {...external}
          className="group relative flex flex-col justify-between overflow-hidden border-[3px] bg-ink p-6 text-white shadow-comic"
        >
          <span aria-hidden="true" className="halftone-light absolute inset-0 opacity-20" />
          <span className="relative flex items-center justify-between font-bold">
            {t('comicFeatured')} <Arrow />
          </span>
          <span className="relative my-5 flex items-baseline gap-5">
            <strong className="font-display text-8xl sm:text-9xl font-normal transition-transform group-hover:-rotate-3">
              {featuredProject.name}
            </strong>
            <span className="icon-[ri--star-fill] -mr-3 size-5" aria-label="Stars" />
            {featuredProject.stars}
          </span>
          <span className="relative text-sm">{t('comicFeatured60sDesc')}</span>
        </a>
        <div>
          {featuredProjects
            .filter((project) => project.url !== featuredProject.url)
            .map((project) => (
              <a
                key={project.url}
                href={project.url}
                {...external}
                className="group flex items-center gap-3 border-b border-ash py-4 hover:bg-mist sm:gap-5"
              >
                <span className="w-14 text-sm text-graphite max-sm:hidden">{t(project.categoryKey)}</span>
                <strong className="mr-auto font-mono text-sm sm:text-lg">{project.name}</strong>
                <span className="flex w-16 items-center gap-1 font-mono text-sm">
                  <span className="icon-[ri--star-line] size-4" aria-label="Stars" />
                  {project.stars}
                </span>
                <Arrow />
              </a>
            ))}
          <a
            href={SITE_CONFIG.projects}
            {...external}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4"
          >
            {t('comicMoreProjects')}
            <Arrow />
          </a>
        </div>
      </div>
    </Chapter>
  )
}

function Contact() {
  const { t } = useI18n()
  return (
    <Chapter index={3}>
      <p className="leading-7">{t('comicContactText')}</p>
      <div className="mt-6 flex flex-wrap gap-4">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            className="group action bg-white"
            aria-label={t(link.name) + ' ' + link.account}
            href={link.url}
            {...external}
          >
            <span aria-hidden="true" className={link.icon + ' size-5'} />
            {link.account}
            <Arrow />
          </a>
        ))}
      </div>
    </Chapter>
  )
}

function HomeContent() {
  const { t } = useI18n()
  return (
    <div id="top" className="min-h-screen overflow-x-clip px-4 sm:px-8">
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.055] mix-blend-multiply"
      />
      <div className="mx-auto max-w-[1080px]">
        <Masthead />
        <main>
          <Cover />
          <About />
          <Life />
          <Projects />
          <Contact />
        </main>
        <footer className="mt-20 flex items-center justify-between border-t-2 py-8 font-mono text-xs font-bold">
          <span>© 2019–2026 Viki</span>
          <span className="max-sm:hidden">{t('personalMotto')}</span>
          <a href="#top" className="flex items-center gap-2 hover:underline">
            {t('comicIssue')} / TOP <span aria-hidden="true" className="icon-[ri--arrow-up-line] size-4" />
          </a>
        </footer>
      </div>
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
