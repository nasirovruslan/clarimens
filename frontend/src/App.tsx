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
    color: '#cceab3',
    az: 'Açıq yaşıl',
    en: 'Light green',
    ru: 'Светло-зелёный',
  },
  {
    id: 'mint',
    color: '#c9eee1',
    az: 'Nanə',
    en: 'Mint',
    ru: 'Мятный',
  },
  {
    id: 'olive',
    color: '#dce7b7',
    az: 'Zeytun',
    en: 'Olive',
    ru: 'Оливковый',
  },
  {
    id: 'blue',
    color: '#d2e9f6',
    az: 'Səma',
    en: 'Sky',
    ru: 'Небесный',
  },
  {
    id: 'lavender',
    color: '#e5dff5',
    az: 'Lavanda',
    en: 'Lavender',
    ru: 'Лавандовый',
  },
  {
    id: 'beige',
    color: '#f0e6d0',
    az: 'Bej',
    en: 'Beige',
    ru: 'Бежевый',
  },
  {
    id: 'gray',
    color: '#e8edeb',
    az: 'Boz',
    en: 'Gray',
    ru: 'Серый',
  },
  {
    id: 'dark',
    color: '#172a23',
    az: 'Tünd yaşıl',
    en: 'Dark green',
    ru: 'Тёмно-зелёный',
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

        {/* Bütün səhifələrdə animasiyalı keçid */}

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

        {/* 8 fon seçimi */}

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
                  aria-label="Close"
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
                            item.id === 'dark'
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
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setThemeOpen((value) => !value)
            }}
          >

            <Palette size={20} />

            {themeTitle}

            <span
              className="clarimens-theme-indicator"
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