import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'

import {
  Brain,
  Search,
  Menu,
  X,
  LogIn,
  UserPlus,
  User,
  ShieldCheck,
  LogOut,
  Globe,
  ChevronDown,
  Check,
} from 'lucide-react'

import type { RootState, AppDispatch } from '../app/store'
import { logout } from '../app/authSlice'
import { api } from '../services/api'

const navLinks = [
  { title: 'navbar.home', href: '/' },
  { title: 'navbar.explore', href: '/explore' },
  { title: 'navbar.categories', href: '/categories' },
  { title: 'navbar.community', href: '/community' },
  { title: 'navbar.creator', href: '/creator' },
]

const languages = [
  { code: 'az', label: 'AZ', name: 'Azərbaycan dili' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RU', name: 'Русский' },
]

function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const activeLanguage =
    languages.find(
      (language) =>
        language.code === (
          i18n.resolvedLanguage ||
          i18n.language ||
          'az'
        ).split('-')[0]
    ) || languages[0]

  return (
    <div
      className="relative shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false)
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsOpen(false)
        }
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t('navbar.language')}
        aria-expanded={isOpen}
        className="flex items-center gap-2 rounded-lg border border-[#52845A] bg-[#1C432D] px-3 py-2 font-semibold text-[#C9FF80] hover:bg-[#356B45]"
      >
        <Globe size={19} />

        <span>{activeLanguage.label}</span>

        <ChevronDown
          size={16}
          className={isOpen ? 'rotate-180' : ''}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-52 rounded-xl border border-[#52845A] bg-[#1C432D] p-2 shadow-xl">
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              aria-pressed={
                activeLanguage.code === language.code
              }
              onClick={() => {
                void i18n.changeLanguage(language.code)
                setIsOpen(false)
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm ${
                activeLanguage.code === language.code
                  ? 'bg-[#356B45] font-bold text-[#C9FF80]'
                  : 'text-[#D9FFAA] hover:bg-[#245638]'
              }`}
            >
              {language.name}

              {activeLanguage.code === language.code && (
                <Check size={17} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)

  const { t, i18n } = useTranslation()

  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  )

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    'az'
  ).split('-')[0]

  const mobileMenuLabel =
    currentLanguage === 'ru'
      ? 'Мобильное меню'
      : currentLanguage === 'en'
        ? 'Mobile menu'
        : 'Mobil menyu'

  const creatorLabel =
    currentLanguage === 'ru'
      ? 'Об авторе'
      : currentLanguage === 'en'
        ? 'Creator'
        : 'Müəllif'

  function handleLogout() {
    dispatch(logout())
    dispatch(api.util.resetApiState())

    setMenuOpen(false)

    navigate('/')
  }

  const solidButton =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C9FF80] px-4 py-3 text-sm font-semibold text-[#183A25] hover:bg-[#E6FFC7]'

  const outlineButton =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#52845A] bg-[#1C432D] px-3 py-3 text-sm font-semibold text-[#C9FF80] hover:bg-[#356B45]'

  const logoutButton =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-red-300/40 px-3 py-3 text-sm font-semibold text-red-200 hover:bg-red-400/15'

  return (
    <header
      style={{
        backgroundColor: '#245638',
        color: '#E6FFC7',
      }}
      className="sticky top-0 z-50 border-b border-[#52845A]"
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 lg:px-8">

        {/* LOQO */}

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          {!logoError ? (
            <img
              src="/brain-transparent.png"
              alt=""
              onError={() => setLogoError(true)}
              className="h-12 w-12 object-contain"
            />
          ) : (
            <Brain
              size={42}
              className="text-red-600"
            />
          )}

          <span
            translate="no"
            className="text-xl font-black tracking-wider text-[#C9FF80]"
          >
            CLARIMENS
          </span>
        </Link>

        {/* ƏSAS MENYU */}

        <div className="hidden items-center gap-5 2xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap border-b-2 py-2 text-sm ${
                  isActive
                    ? 'border-[#C9FF80] font-bold text-[#C9FF80]'
                    : 'border-transparent font-medium text-[#D9FFAA] hover:border-[#52845A] hover:text-[#E6FFC7]'
                }`
              }
            >
              <span
                translate={
                  link.href === '/community'
                    ? 'no'
                    : 'yes'
                }
              >
                {link.href === '/creator'
                  ? creatorLabel
                  : t(link.title)}
              </span>
            </NavLink>
          ))}
        </div>

        {/* SAĞ TƏRƏFDƏKİ DÜYMƏLƏR */}

        <div className="hidden items-center gap-3 2xl:flex">

          <LanguageSwitcher />

          <button
            type="button"
            aria-label={t('navbar.search')}
            title={t('navbar.search')}
            onClick={() => navigate('/explore')}
            className="rounded-lg p-3 text-[#C9FF80] hover:bg-[#356B45]"
          >
            <Search size={22} />
          </button>

          {isAuthenticated && user ? (
            <>
              <Link
                to="/profile"
                title={t('navbar.profile')}
                className={outlineButton}
              >
                <User size={18} />

                <span className="max-w-24 truncate">
                  {user.name}
                </span>
              </Link>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className={solidButton} style={{ color: "#000000" }}
                >
                  <ShieldCheck size={19} />

                  {t('navbar.admin')}
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className={logoutButton}
              >
                <LogOut size={18} />

                {t('navbar.logout')}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={outlineButton}
              >
                <LogIn size={18} />

                {t('navbar.login')}
              </Link>

              <Link
                to="/register"
                className={solidButton}
              >
                <UserPlus size={18} />

                {t('navbar.register')}
              </Link>
            </>
          )}
        </div>

        {/* MOBİL MENYU DÜYMƏSİ */}

        <div className="flex items-center gap-2 2xl:hidden">

          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={mobileMenuLabel}
            aria-expanded={menuOpen}
            className="rounded-lg p-2 text-[#C9FF80] hover:bg-[#356B45]"
          >
            {menuOpen
              ? <X size={28} />
              : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBİL MENYU */}

      {menuOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#52845A] bg-[#1C432D] px-6 py-5 2xl:hidden">

          <div className="flex flex-col gap-3">

            <div className="flex items-center justify-between gap-3 rounded-xl bg-[#245638] p-3">

              <span className="text-sm font-semibold text-[#C9FF80]">
                {t('navbar.language')}
              </span>

              <LanguageSwitcher />
            </div>

            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg p-3 ${
                    isActive
                      ? 'bg-[#356B45] font-bold text-[#C9FF80]'
                      : 'text-[#D9FFAA] hover:bg-[#245638]'
                  }`
                }
              >
                {link.href === '/creator'
                  ? creatorLabel
                  : t(link.title)}
              </NavLink>
            ))}

            {isAuthenticated && user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className={outlineButton}
                >
                  <User size={18} />

                  {user.name} — {t('navbar.profile')}
                </Link>

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    className={solidButton} style={{ color: "#000000" }}
                  >
                    <ShieldCheck size={19} />

                    {t('navbar.admin')}
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className={logoutButton}
                >
                  <LogOut size={18} />

                  {t('navbar.logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className={outlineButton}
                >
                  <LogIn size={18} />

                  {t('navbar.login')}
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className={solidButton}
                >
                  <UserPlus size={18} />

                  {t('navbar.register')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
