import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { STORAGE_KEYS } from '../constants'
import type { Language } from '../types'

const zh = {
  htmlTitle: 'Viki 的小站 · 代码与生活',
  blog: '博客',
  projects: '项目',
  chinese: '中文',
  english: '英文',
  language: '语言',
  personalProfile: '个人简介',
  avatarAlt: '个人头像',
  metaDescription: '个人网站 - 展示博客文章和项目作品',
  metaKeywords: '个人网站,作品集,博客,项目展示',
  errorOccurred: '发生错误',
  refresh: '刷新页面',

  personalName: 'Viki',
  personalTitle: '前端开发 <工程师 />',
  personalMotto: '大道至简。',

  notFoundTitle: '404',
  notFoundHtmlTitle: '404 - Viki 的小站',
  notFoundMessage: '页面未找到',
  backToHome: '返回首页',

  github: 'GitHub',
  email: '邮箱',
  rss: 'RSS 订阅',

  coverAlt: '三只猫坐在屋顶，眺望成都的天际线与远山。',
  comicIssue: '第 01 期',
  comicContents: '目录',
  comicHello: '你好，我是 Viki，一个热爱生活的技术控。',
  comicLocation: '现居成都',
  comicBlogTagline: 'Viki 写东西的地方 · 生活需要记录',
  comicAbout: '自述',
  comicBio1:
    '出生于南方的小县城，初中开始接触编程，写过易语言，也玩过 QQ 机器人。高考后进入南昌大学，加入家园工作室，接触并爱上了 Web 前端，买了域名开始写博客。',
  comicBio2:
    '后来 TypeScript 慢慢成为我生活的重要部分，我用它写开源和感兴趣的东西。大三暑假在北京百度实习，校招加入南京 SHEIN 前端架构组；工作三年后离职，随 Mio 回到四川成都定居。',
  comicProfile: '角色档案',
  comicProfileOriginLabel: '起点',
  comicProfileOrigin: '南昌大学 · 家园工作室',
  comicProfileJourneyLabel: '经历',
  comicProfileJourney: '北京百度（实习）→ 南京 SHEIN → 成都',
  comicProfileStackLabel: '常用',
  comicProfileStack: 'TypeScript · React · 开源',
  comicProfileNowLabel: '现居',
  comicProfileNow: '四川成都',
  comicLife: '生活',
  comicLifeIntro: '代码之外，是游戏、猫、旅行、音乐和电影。',
  comicLifeGameTitle: '玩家',
  comicLifeGameBody: '4070 Super 主机，主玩 CS2，喜欢 Team Spirit 的 donk 和 zont1x。',
  comicLifeCatsTitle: '铲屎官',
  comicLifeCatsBody: '家里有三只猫：三花「可乐」、米努特「雪球」和蓝白「蓝莓」。',
  comicLifeTravelTitle: '在路上',
  comicLifeTravelBody: '喜欢亲近自然、品尝各地美食，和 Mio 去了很多地方，游玩记录都写在博客里。',
  comicLifeMusicTitle: '耳机常驻',
  comicLifeMusicBody: '听流行、R&B 和民谣，偏爱周杰伦；自学过吉他，还想重新捡起来。',
  comicFeatured: '代表作',
  comicFeatured60sDesc: '每天 60 秒读懂世界 · 数据与 API 聚合服务。',
  comicCatService: '服务',
  comicCatApp: '应用',
  comicCatLibrary: '类库',
  comicMoreProjects: '在 GitHub 探索更多',
  comicContact: '联系',
  comicContactText: '这个博客主要记录前端、开源、生活与旅行。欢迎找我玩。',
  comicNotFoundLead: '走错片场了，这一格是空的。',
} as const

export type TranslationKey = keyof typeof zh

const en: Record<TranslationKey, string> = {
  htmlTitle: "Viki's Corner · Code & Life",
  blog: 'Blog',
  projects: 'Projects',
  chinese: 'Chinese',
  english: 'English',
  language: 'Language',
  personalProfile: 'Personal Profile',
  avatarAlt: 'Personal Avatar',
  metaDescription: 'Personal Website - Featuring Blog Posts and Projects',
  metaKeywords: 'personal website,portfolio,blog,projects',
  errorOccurred: 'An Error Occurred',
  refresh: 'Refresh Page',

  personalName: 'Viki',
  personalTitle: 'Front End <Developer />',
  personalMotto: 'Less is more.',

  notFoundTitle: '404',
  notFoundHtmlTitle: "404 - Viki's Corner",
  notFoundMessage: 'Page Not Found',
  backToHome: 'Back to Home',

  github: 'GitHub',
  email: 'Email',
  rss: 'RSS Feed',

  coverAlt: 'Three cats on a rooftop overlooking Chengdu and the mountains.',
  comicIssue: 'ISSUE 01',
  comicContents: 'Contents',
  comicHello: "Hi, I'm Viki — a tech lover who enjoys life.",
  comicLocation: 'Based in Chengdu',
  comicBlogTagline: "Viki's writing corner — life needs recording",
  comicAbout: 'About',
  comicBio1:
    'Born in a small southern town, I started coding in middle school with E-language and QQ bots. After the gaokao I entered Nanchang University, joined Jiayuan Studio, fell in love with web frontend, bought a domain and started this blog.',
  comicBio2:
    'TypeScript gradually became a big part of my life — I use it for open source and anything I am curious about. After a summer internship at Baidu in Beijing, I joined SHEIN’s frontend architecture team in Nanjing; three years later I left and moved with Mio to Chengdu, Sichuan.',
  comicProfile: 'Character Sheet',
  comicProfileOriginLabel: 'Origin',
  comicProfileOrigin: 'Nanchang University · Jiayuan Studio',
  comicProfileJourneyLabel: 'Journey',
  comicProfileJourney: 'Baidu intern → SHEIN → Chengdu',
  comicProfileStackLabel: 'Stack',
  comicProfileStack: 'TypeScript · React · Open Source',
  comicProfileNowLabel: 'Now',
  comicProfileNow: 'Chengdu, Sichuan',
  comicLife: 'Life',
  comicLifeIntro: 'Off the clock: games, cats, travel, music and movies.',
  comicLifeGameTitle: 'Gamer',
  comicLifeGameBody: 'Running a 4070 Super, mainly playing CS2 — a fan of Team Spirit, especially donk and zont1x.',
  comicLifeCatsTitle: 'Cat Person',
  comicLifeCatsBody: 'Three cats at home: calico Kele, Minuet Xueqiu and bicolor Lanmei.',
  comicLifeTravelTitle: 'Wanderer',
  comicLifeTravelBody: 'Into nature and good food — many trips with Mio, all written up on the blog.',
  comicLifeMusicTitle: 'Listener',
  comicLifeMusicBody:
    'Pop, R&B and folk, with a soft spot for Jay Chou. Tried learning guitar; hope to pick it up again.',
  comicFeatured: 'Featured',
  comicFeatured60sDesc: 'Your daily 60-second news digest and data API hub.',
  comicCatService: 'Service',
  comicCatApp: 'App',
  comicCatLibrary: 'Library',
  comicMoreProjects: 'Explore more on GitHub',
  comicContact: 'Contact',
  comicContactText: 'This blog covers frontend, open source, life and travel. Say hi anytime.',
  comicNotFoundLead: 'Wrong panel — this one is blank.',
}

export const translations = { zh, en } as const

function detectLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEYS.language)
  if (saved === 'zh' || saved === 'en') return saved
  return navigator.language.startsWith('zh') ? 'zh' : 'en'
}

function syncDocument(lang: Language, titleKey: TranslationKey) {
  const t = translations[lang]
  const title = t[titleKey]
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  document.title = title

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector)
    if (el) el.content = content
  }

  setMeta('meta[name="description"]', t.metaDescription)
  setMeta('meta[name="keywords"]', t.metaKeywords)
  setMeta('meta[property="og:title"]', title)
  setMeta('meta[property="og:description"]', t.metaDescription)
  setMeta('meta[property="og:locale"]', lang === 'zh' ? 'zh_CN' : 'en_US')
  setMeta('meta[name="twitter:title"]', title)
  setMeta('meta[name="twitter:description"]', t.metaDescription)
}

interface I18nContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children, titleKey = 'htmlTitle' }: { children: ReactNode; titleKey?: TranslationKey }) {
  const [lang, setLangState] = useState<Language>('zh')

  useEffect(() => {
    setLangState(detectLanguage())
  }, [])

  useEffect(() => {
    syncDocument(lang, titleKey)
  }, [lang, titleKey])

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next)
        localStorage.setItem(STORAGE_KEYS.language, next)
      },
      t: (key) => translations[lang][key],
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
