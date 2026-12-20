import { useState } from 'react'
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import {
  BookOpen,
  Globe,
  Lightbulb,
  Users,
  ArrowUpRight,
  ArrowRight,
  Palette,
  Check,
} from 'lucide-react'

const themes = {
  green: {
    background: '#cceab3',
    surface: '#e5f3d6',
    accent: '#b2d993',
    border: '#a3c58b',
    text: '#142419',
    muted: '#36513b',
    primary: '#23452a',
    buttonText: '#ffffff',
  },

  mint: {
    background: '#c9eee1',
    surface: '#e4f6ed',
    accent: '#afdcca',
    border: '#99cabb',
    text: '#15382c',
    muted: '#365b4d',
    primary: '#205841',
    buttonText: '#ffffff',
  },

  olive: {
    background: '#dce7b7',
    surface: '#eef2d9',
    accent: '#c3d29c',
    border: '#b1c28f',
    text: '#29321d',
    muted: '#4e5c39',
    primary: '#45572c',
    buttonText: '#ffffff',
  },

  blue: {
    background: '#d2e9f6',
    surface: '#e9f5fc',
    accent: '#b4d7eb',
    border: '#a5c5d9',
    text: '#173347',
    muted: '#3c596c',
    primary: '#285875',
    buttonText: '#ffffff',
  },

  lavender: {
    background: '#e5dff5',
    surface: '#f2eefb',
    accent: '#cec0e9',
    border: '#c3b5d9',
    text: '#302344',
    muted: '#5c4d73',
    primary: '#5b4380',
    buttonText: '#ffffff',
  },

  beige: {
    background: '#f0e6d0',
    surface: '#f9f4e8',
    accent: '#e0d3b6',
    border: '#d3c6aa',
    text: '#3b3428',
    muted: '#615442',
    primary: '#6b593e',
    buttonText: '#ffffff',
  },

  gray: {
    background: '#e8edeb',
    surface: '#f8faf9',
    accent: '#d5ded9',
    border: '#c4d1ca',
    text: '#1d3027',
    muted: '#43564a',
    primary: '#385547',
    buttonText: '#ffffff',
  },

  dark: {
    background: '#172a23',
    surface: '#233e33',
    accent: '#345b49',
    border: '#456b57',
    text: '#f0f8e9',
    muted: '#c1d8c6',
    primary: '#bbdf9c',
    buttonText: '#172a23',
  },
}

type ThemeName = keyof typeof themes

const themeNames: Record<
  ThemeName,
  { az: string; en: string; ru: string }
> = {
  green: {
    az: 'Açıq yaşıl',
    en: 'Light green',
    ru: 'Светло-зелёный',
  },
  mint: {
    az: 'Nanə yaşılı',
    en: 'Mint',
    ru: 'Мятный',
  },
  olive: {
    az: 'Zeytun yaşılı',
    en: 'Olive',
    ru: 'Оливковый',
  },
  blue: {
    az: 'Açıq mavi',
    en: 'Light blue',
    ru: 'Голубой',
  },
  lavender: {
    az: 'Lavanda',
    en: 'Lavender',
    ru: 'Лавандовый',
  },
  beige: {
    az: 'Bej',
    en: 'Beige',
    ru: 'Бежевый',
  },
  gray: {
    az: 'Açıq boz',
    en: 'Light gray',
    ru: 'Светло-серый',
  },
  dark: {
    az: 'Tünd yaşıl',
    en: 'Dark green',
    ru: 'Тёмно-зелёный',
  },
}

const copy = {
  az: {
    heading: 'Öyrənmək yeni bir baxışdır.',
    theme: 'Fon seçimi',
    categories: 'Bilik kateqoriyaları',
    discover: 'Bilik dünyasını kəşf et',
    community: 'Müzakirəyə qoşul',
  },

  en: {
    heading: 'Learning is a new perspective.',
    theme: 'Background',
    categories: 'Knowledge categories',
    discover: 'Discover the world of knowledge',
    community: 'Join the discussion',
  },

  ru: {
    heading: 'Познание — новый взгляд на мир.',
    theme: 'Выбор фона',
    categories: 'Категории знаний',
    discover: 'Откройте мир знаний',
    community: 'Присоединиться к обсуждению',
  },
}

const features = [
  {
    title: 'home.features.library.title',
    description: 'home.features.library.description',
    icon: BookOpen,
    path: '/explore',
  },
  {
    title: 'home.features.explanations.title',
    description: 'home.features.explanations.description',
    icon: Lightbulb,
    path: '/explore',
  },
  {
    title: 'home.features.community.title',
    description: 'home.features.community.description',
    icon: Users,
    path: '/community',
  },
  {
    title: 'home.features.discovery.title',
    description: 'home.features.discovery.description',
    icon: Globe,
    path: '/categories',
  },
]

function Home() {
  const { t, i18n } = useTranslation()

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    'az'
  ).split('-')[0]

  const language =
    currentLanguage === 'en'
      ? 'en'
      : currentLanguage === 'ru'
        ? 'ru'
        : 'az'

  const text = copy[language]

  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem('clarimens_home_theme')

      if (
        saved &&
        Object.prototype.hasOwnProperty.call(themes, saved)
      ) {
        return saved as ThemeName
      }
    } catch {
      // Saxlanmış tema olmadıqda standart tema seçilir.
    }

    return 'green'
  })

  const colors = themes[theme]

  function changeTheme(value: ThemeName) {
    setTheme(value)

    try {
      localStorage.setItem('clarimens_home_theme', value)
    } catch {
      // Tema yadda saxlanılmasa da görüntü dəyişir.
    }
  }

  const themeStyle = {
    '--home-bg': colors.background,
    '--home-surface': colors.surface,
    '--home-accent': colors.accent,
    '--home-border': colors.border,
    '--home-text': colors.text,
    '--home-muted': colors.muted,
    '--home-primary': colors.primary,
    '--home-button-text': colors.buttonText,
    backgroundColor: colors.background,
    color: colors.text,
  } as CSSProperties

  return (
    <main
      style={themeStyle}
      className="min-h-screen overflow-hidden"
    >

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-12">

        {/* FON SEÇİMİ */}

        <div className="flex justify-end">

          <details className="relative z-20">

            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl border border-[var(--home-border)] bg-[var(--home-surface)] px-4 py-3 text-sm font-semibold text-[var(--home-text)] shadow-sm">

              <Palette size={19} />

              {text.theme}

              <span
                className="h-5 w-5 rounded-full border border-[var(--home-border)]"
                style={{
                  backgroundColor: colors.background,
                }}
              />

            </summary>

            <div className="absolute right-0 mt-3 w-64 space-y-1 rounded-2xl border border-[var(--home-border)] bg-[var(--home-surface)] p-3 shadow-xl">

              {(Object.keys(themes) as ThemeName[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={theme === item}
                  onClick={(event) => {
                    changeTheme(item)
                    event.currentTarget.closest('details')?.removeAttribute('open')
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-[var(--home-accent)]"
                >

                  <span
                    className="h-7 w-7 shrink-0 rounded-full border border-black/20"
                    style={{
                      backgroundColor: themes[item].background,
                    }}
                  />

                  <span className="flex-1">
                    {themeNames[item][language]}
                  </span>

                  {theme === item && (
                    <Check
                      size={18}
                      className="text-[var(--home-primary)]"
                    />
                  )}

                </button>
              ))}

            </div>

          </details>

        </div>

        {/* ANA SƏHİFƏNİN ƏSAS HİSSƏSİ */}

        <section className="grid min-h-[580px] items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">

          <div>

            <p
              translate="no"
              className="mb-7 flex items-center gap-3 text-sm font-bold tracking-[0.18em] text-[var(--home-primary)]"
            >

              <span className="h-3 w-3 rounded-full bg-red-600" />

              CLARIMENS

            </p>

            <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">

              {text.heading}

            </h1>

            <p
              translate="no"
              className="mt-6 text-xl font-semibold text-[var(--home-primary)]"
            >
              Knowledge Made Clear.
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--home-muted)]">
              {t('home.description')}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/explore"
                className="inline-flex items-center gap-3 rounded-lg bg-[var(--home-primary)] px-6 py-4 font-semibold text-[var(--home-button-text)] hover:opacity-90"
              >

                {t('home.startExploring')}

                <ArrowRight size={20} />

              </Link>

              <Link
                to="/categories"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--home-primary)] px-6 py-4 font-semibold text-[var(--home-primary)] hover:bg-[var(--home-surface)]"
              >

                {text.categories}

              </Link>

            </div>

          </div>

          {/* ŞƏFFAF FONLU QIRMIZI BEYİN */}

          <div className="relative mx-auto flex min-h-[400px] w-full max-w-lg items-center justify-center lg:min-h-[500px]">

            <div
              aria-hidden="true"
              className="absolute inset-x-8 inset-y-0 rounded-t-[48%] rounded-b-3xl border border-[var(--home-border)] bg-[var(--home-accent)]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-14 inset-y-6 rounded-t-[48%] rounded-b-2xl border border-[var(--home-border)]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-20 inset-y-12 rounded-t-[48%] rounded-b-2xl border border-[var(--home-border)]"
            />

            <img
              src="/brain-transparent.png"
              alt={
                language === 'az'
                  ? 'İnsan beyninin təsviri'
                  : language === 'ru'
                    ? 'Изображение человеческого мозга'
                    : 'Human brain illustration'
              }
              className="relative z-10 h-[330px] w-[290px] object-contain drop-shadow-2xl sm:h-[410px] sm:w-[340px]"
            />

            <Link
              to="/explore"
              className="absolute left-0 top-12 z-10 flex items-center gap-3 rounded-xl border border-[var(--home-border)] bg-[var(--home-surface)] p-4 shadow-lg"
            >

              <BookOpen
                size={25}
                className="text-[var(--home-primary)]"
              />

              <span className="text-sm font-semibold">
                {t('home.features.library.title')}
              </span>

            </Link>

            <Link
              to="/community"
              className="absolute bottom-12 right-0 z-10 flex items-center gap-3 rounded-xl border border-[var(--home-border)] bg-[var(--home-primary)] p-4 text-[var(--home-button-text)] shadow-lg"
            >

              <Users size={24} />

              <span
                translate="no"
                className="font-semibold"
              >
                KNOWHUB
              </span>

            </Link>

          </div>

        </section>

        {/* BİLİK BÖLMƏLƏRİ */}

        <section
          id="features"
          className="border-t border-[var(--home-border)] py-14"
        >

          <h2 className="mb-10 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
            {text.discover}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <Link
                  key={feature.title}
                  to={feature.path}
                  className="group flex min-h-64 flex-col rounded-2xl border border-[var(--home-border)] bg-[var(--home-surface)] p-6 hover:border-[var(--home-primary)]"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--home-accent)] text-[var(--home-primary)]">

                      <Icon size={27} />

                    </div>

                    <ArrowUpRight
                      size={22}
                      className="text-[var(--home-primary)]"
                    />

                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {t(feature.title)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--home-muted)]">
                    {t(feature.description)}
                  </p>

                </Link>
              )
            })}

          </div>

        </section>

        {/* KNOWHUB */}

        <section className="mb-14 flex flex-col justify-between gap-7 rounded-3xl bg-[var(--home-primary)] p-8 text-[var(--home-button-text)] md:flex-row md:items-center md:p-12">

          <div className="max-w-2xl">

            <h2
              translate="no"
              className="font-serif text-4xl"
            >
              KNOWHUB
            </h2>

            <p className="mt-4 leading-relaxed opacity-90">
              {t('home.features.community.description')}
            </p>

          </div>

          <Link
            to="/community"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--home-surface)] px-6 py-4 font-semibold text-[var(--home-text)] hover:opacity-90"
          >

            {text.community}

            <ArrowUpRight size={19} />

          </Link>

        </section>

        {/* FOOTER */}

        <footer className="flex flex-wrap justify-between gap-3 border-t border-[var(--home-border)] py-7 text-sm text-[var(--home-muted)]">

          <span translate="no">
            © 2026 CLARIMENS
          </span>

          <span translate="no">
            Knowledge Made Clear.
          </span>

        </footer>

      </div>

    </main>
  )
}

export default Home