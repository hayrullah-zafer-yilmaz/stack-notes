import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'
import { courseSidebar, courses } from './courses'

const base = process.env.SITE_BASE ?? '/'

export default defineConfig({
  base,
  lang: 'tr-TR',
  title: 'StackNotes',
  description: 'Programlamayı temelinden, bölüm bölüm ve adım adım anlatan eğitim notları.',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'force-dark',
  srcExclude: ['README.tr.md'],

  transformPageData(pageData, { siteConfig }) {
    try {
      const source = readFileSync(join(siteConfig.srcDir, pageData.relativePath), 'utf8')
      const body = source.replace(/^---[\s\S]*?---/, '')
      const codeLines = (body.match(/```[\s\S]*?```/g) ?? []).join('\n').split('\n').length
      const prose = body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ')
      const words = prose.split(/\s+/).filter(Boolean).length
      pageData.frontmatter.readingTime = Math.max(1, Math.round(words / 200 + codeLines / 15))
    } catch {}
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#0f100d' }]
  ],

  markdown: {
    container: {
      tipLabel: 'İpucu',
      warningLabel: 'Uyarı',
      dangerLabel: 'Tehlike',
      infoLabel: 'Bilgi',
      detailsLabel: 'Ayrıntılar'
    },
    codeCopyButtonTitle: 'Kopyala'
  },

  themeConfig: {
    logo: { src: '/logo.svg', alt: 'StackNotes' },
    siteTitle: false,

    socialLinks: [{ icon: 'github', link: 'https://github.com/hayrullah-zafer-yilmaz', ariaLabel: 'GitHub' }],

    sidebar: Object.fromEntries(courses.map((course) => [`/${course.slug}/`, courseSidebar(course)])),

    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          return md
            .render(src, env)
            .replace(/<div class="language-[\s\S]*?<\/pre><\/div>/g, '')
            .replace(/<pre[\s\S]*?<\/pre>/g, '')
        },
        translations: {
          button: {
            buttonText: 'Konularda ara',
            buttonAriaLabel: 'Konularda ara'
          },
          modal: {
            displayDetails: 'Ayrıntılı listeyi göster',
            resetButtonTitle: 'Aramayı temizle',
            backButtonTitle: 'Aramayı kapat',
            noResultsText: 'Sonuç bulunamadı',
            footer: {
              selectText: 'seç',
              selectKeyAriaLabel: 'enter',
              navigateText: 'gezin',
              navigateUpKeyAriaLabel: 'yukarı ok',
              navigateDownKeyAriaLabel: 'aşağı ok',
              closeText: 'kapat',
              closeKeyAriaLabel: 'escape'
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: 'Bu sayfada' },
    docFooter: { prev: 'Önceki sayfa', next: 'Sonraki sayfa' },
    lastUpdated: {
      text: 'Son güncelleme',
      formatOptions: { dateStyle: 'long', forceLocale: true }
    },

    sidebarMenuLabel: 'Menü',
    returnToTopLabel: 'Başa dön',
    skipToContentLabel: 'İçeriğe geç',
    externalLinkIcon: true
  }
})
