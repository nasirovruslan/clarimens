import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Palette, Check, X } from 'lucide-react'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AuthInitializer from './components/AuthInitializer'

import Home from './pages/Home'
import Explore from './pages/Explore'
import Categories from './pages/Categories'
import Community from './pages/Community'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Admin from './pages/Admin'
import ArticleDetail from './pages/ArticleDetail'
import QuestionDetail from './pages/QuestionDetail'
import Creator from './pages/Creator'

const themes = [
  {
    id: 'green',
    color: '#90EE90',
    az: 'Açıq yaşıl',
    en: 'Light green',
    ru: 'Светло-зелёный',
  },
  {
    id: 'mint',
    color: '#C9EEE1',
    az: 'Nanə',
    en: 'Mint',
    ru: 'Мятный',
  },
  {
    id: 'olive',
    color: '#FFFF00',
    az: 'Sarı',
    en: 'Yellow',
    ru: 'Жёлтый',
  },
  {
    id: 'blue',
    color: '#D2E9F6',
    az: 'Səma',
    en: 'Sky',
    ru: 'Небесный',
  },
  {
    id: 'lavender',
    color: '#E6E0F6',
    az: 'Lavanda',
    en: 'Lavender',
    ru: 'Лавандовый',
  },
  {
    id: 'beige',
    color: '#F3E6D6',
    az: 'Bej',
    en: 'Beige',
    ru: 'Бежевый',
  },
  {
    id: 'gray',
    color: '#E8EDEB',
    az: 'Boz',
    en: 'Gray',
    ru: 'Серый',
  },
  {
    id: 'dark',
    color: '#172A23',
    az: 'Tünd yaşıl',
    en: 'Dark green',
    ru: 'Тёмно-зелёный',
  },
  {
    id: 'red',
    color: '#FF0000',
    az: 'Qırmızı',
    en: 'Red',
    ru: 'Красный',
  },
  {
    id: 'orange',
    color: '#FFF1E0',
    az: 'Narıncı',
    en: 'Orange',
    ru: 'Оранжевый',
  },
  {
    id: 'brown',
    color: '#E8D7C6',
    az: 'Qəhvəyi',
    en: 'Brown',
    ru: 'Коричневый',
  },
  {
    id: 'white',
    color: '#FFFFFF',
    az: 'Ağ',
    en: 'White',
    ru: 'Белый',
  },
  {
    id: 'black',
    color: '#0B0F14',
    az: 'Qara',
    en: 'Black',
    ru: 'Чёрный',
  },
  {
    id: 'navy',
    color: '#142B65',
    az: 'Tünd göy',
    en: 'Dark blue',
    ru: 'Тёмно-синий',
  },
] as const

type ThemeId = (typeof themes)[number]['id']

function getSavedTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(
      'clarimens_home_theme'
    )

    const found = themes.find(
      (theme) => theme.id === saved
    )

    return found?.id ?? 'green'
  } catch {
    return 'green'
  }
}

function App() {
  const location = useLocation()
  const { i18n } = useTranslation()

  const [theme, setTheme] =
    useState<ThemeId>(getSavedTheme)

  const [themeOpen, setThemeOpen] =
    useState(false)

  const language =
    i18n.language.startsWith('ru')
      ? 'ru'
      : i18n.language.startsWith('en')
        ? 'en'
        : 'az'

  const themeTitle =
    language === 'ru'
      ? 'Выбор фона'
      : language === 'en'
        ? 'Choose theme'
        : 'Fon seçimi'

  const closeTitle =
    language === 'ru'
      ? 'Закрыть'
      : language === 'en'
        ? 'Close'
        : 'Bağla'

  const isHome = location.pathname === '/'

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register'

  useEffect(() => {
    try {
      localStorage.setItem(
        'clarimens_home_theme',
        theme
      )
    } catch {
      // Local storage unavailable
    }
  }, [theme])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">

      <div
        className="clarimens-app"
        data-clarimens-theme={theme}
      >

        <AuthInitializer />

        <Navbar />

        <motion.div
          key={location.pathname}
          className="clarimens-route"
          data-page={
            isAuthPage ? 'auth' : 'content'
          }
          style={{
            animation: 'none',
          }}
          initial={
            isHome
              ? false
              : {
                  opacity: 0,
                  y: 65,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <Routes location={location}>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/explore"
              element={<Explore />}
            />

            <Route
              path="/categories"
              element={<Categories />}
            />

            <Route
              path="/community"
              element={<Community />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/creator"
              element={<Creator />}
            />

            <Route
              path="/articles/:slug"
              element={<ArticleDetail />}
            />

            <Route
              path="/community/:id"
              element={<QuestionDetail />}
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <Admin />
                </ProtectedRoute>
              }
            />

          </Routes>

        </motion.div>

        {/* 14 fon seçimi */}

        <div
          className="clarimens-theme-picker"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setThemeOpen(false)
            }
          }}
        >

          {themeOpen && (
            <motion.div
              id="clarimens-theme-panel"
              className="clarimens-theme-panel"
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.3,
              }}
            >

              <div className="clarimens-theme-header">

                <strong>{themeTitle}</strong>

                <button
                  type="button"
                  onClick={() => setThemeOpen(false)}
                  aria-label={closeTitle}
                >
                  <X size={20} />
                </button>

              </div>

              <div className="clarimens-theme-grid">

                {themes.map((item) => (

                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    className="clarimens-theme-option"
                    aria-pressed={theme === item.id}
                    onClick={() => {
                      setTheme(item.id)
                      setThemeOpen(false)
                    }}
                  >

                    <span
                      className="clarimens-theme-color"
                      style={{
                        backgroundColor: item.color,
                      }}
                    >

                      {theme === item.id && (
                        <Check
                          size={20}
                          color={
                            ['dark', 'black', 'navy', 'red'].includes(item.id)
                              ? '#ffffff'
                              : '#21452c'
                          }
                        />
                      )}

                    </span>

                    <span>{item[language]}</span>

                  </motion.button>

                ))}

              </div>

            </motion.div>
          )}

          <motion.button
            type="button"
            className="clarimens-theme-trigger"
            aria-expanded={themeOpen}
            aria-controls={
              themeOpen
                ? 'clarimens-theme-panel'
                : undefined
            }
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setTheme(themes[(themes.findIndex((item) => item.id === theme) + 1) % themes.length].id)
              setThemeOpen(false)
            }}
          >

            <Palette size={20} />

            {themeTitle}

            <span
              className="clarimens-theme-indicator"
              onClick={(event) => {
                event.stopPropagation()
                setThemeOpen((value) => !value)
              }}
              style={{
                backgroundColor: themes.find(
                  (item) => item.id === theme
                )?.color,
              }}
            />

          </motion.button>

        </div>

      </div>

    </MotionConfig>
  )
}

export default App


