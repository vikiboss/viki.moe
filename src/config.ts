import { SITE_CONFIG } from './constants'
import type { SocialLink } from './types'

export const siteConfig = {
  avatarUrl: 'https://blog.viki.moe/avatar.png',
}

export const socialLinks: SocialLink[] = [
  { name: 'github', url: SITE_CONFIG.github, account: 'vikiboss', icon: 'icon-[ri--github-fill]' },
  { name: 'email', url: `mailto:${SITE_CONFIG.email}`, account: SITE_CONFIG.email, icon: 'icon-[ri--mail-fill]' },
  { name: 'rss', url: SITE_CONFIG.rss, account: 'blog.viki.moe/rss', icon: 'icon-[ri--rss-fill]' },
]

export type ProjectCategoryKey = 'comicCatService' | 'comicCatApp' | 'comicCatLibrary'

export interface Project {
  name: string
  url: string
  stars: string
  categoryKey: ProjectCategoryKey
}

export const featuredProject: Project = {
  name: '60s',
  url: 'https://github.com/vikiboss/60s',
  stars: '5.8k+',
  categoryKey: 'comicCatService',
}

export const featuredProjects: Project[] = [
  featuredProject,
  { name: 'R2 Web', url: 'https://github.com/vikiboss/r2-web', stars: '480+', categoryKey: 'comicCatApp' },
  { name: '@shined/react-use', url: 'https://github.com/sheinsight/react-use', stars: '60+', categoryKey: 'comicCatLibrary' },
  { name: 'mioki', url: 'https://github.com/vikiboss/mioki', stars: '20+', categoryKey: 'comicCatLibrary' },
  { name: '@shined/reactive', url: 'https://github.com/sheinsight/reactive', stars: '20+', categoryKey: 'comicCatLibrary' },
  { name: 'Major Winner', url: 'https://github.com/vikiboss/major-winner', stars: '10+', categoryKey: 'comicCatApp' },
]
