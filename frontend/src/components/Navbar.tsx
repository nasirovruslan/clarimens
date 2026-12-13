import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
    Brain,
    Search,
    Sun,
    Menu,
    X,
    LogIn,
    UserPlus,
    User,
    ShieldCheck,
    LogOut,
    Globe,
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
            (language) => language.code === i18n.resolvedLanguage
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
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition-colors hover:border-lime-400/40"
            >
                <Globe size={18} className="text-sky-400" />

                <span className="text-sm font-bold text-lime-400">
                    {activeLanguage.label}
                </span>

                <span
                    className={`text-xs text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                    }`}
                >
                    ▼
                </span>
            </button>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl"
                >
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
                            className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors ${
                                activeLanguage.code === language.code
                                    ? 'bg-lime-400/10 font-semibold text-lime-400'
                                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                            }`}
                        >
                            <span>{language.name}</span>

                            {activeLanguage.code === language.code && (
                                <span className="font-bold">✓</span>
                            )}
                        </button>
                    ))}
                </motion.div>
            )}
        </div>
    )
}

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const { t, i18n } = useTranslation()

    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    const { user, isAuthenticated } = useSelector(
        (state: RootState) => state.auth
    )

    const handleLogout = () => {
        dispatch(logout())
        dispatch(api.util.resetApiState())
        setMenuOpen(false)
        navigate('/')
    }

    const mobileMenuLabel =
        i18n.resolvedLanguage === 'ru'
            ? 'Мобильное меню'
            : i18n.resolvedLanguage === 'en'
                ? 'Mobile menu'
                : 'Mobil menyu'

    const creatorLabel =
        i18n.resolvedLanguage === 'ru'
            ? 'Об авторе'
            : i18n.resolvedLanguage === 'en'
                ? 'Creator'
                : 'Müəllif'

    return (
        <motion.header
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 text-white backdrop-blur-xl"
        >
            <nav className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-4 sm:px-6">

                {/* Loqo */}
                <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex shrink-0 items-center gap-3"
                >
                    <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 shadow-lg shadow-violet-500/30"
                    >
                        <Brain size={27} />
                    </motion.div>

                    <span
                        translate="no"
                        className="bg-linear-to-r from-sky-400 via-violet-400 to-lime-400 bg-clip-text text-xl font-black text-transparent"
                    >
                        CLARIMENS
                    </span>
                </Link>

                {/* Əsas menyu */}
                <div className="hidden items-center gap-3 2xl:flex">
                    {navLinks.map((link) => (
                        <motion.div
                            key={link.href}
                            whileHover={{ y: -2 }}
                        >
                            <NavLink
                                to={link.href}
                                end={link.href === '/'}
                                className={({ isActive }) =>
                                    `whitespace-nowrap transition-colors hover:text-lime-400 ${
                                        isActive
                                            ? 'text-lime-400'
                                            : 'text-slate-300'
                                    } ${
                                        link.href === '/'
                                            ? 'text-lg font-bold'
                                            : 'text-sm font-medium'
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
                        </motion.div>
                    ))}
                </div>

                {/* Sağ tərəfdəki düymələr */}
                <div className="hidden items-center gap-2 2xl:flex">

                    <LanguageSwitcher />

                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.12 }}
                        aria-label={t('navbar.search')}
                        title={t('navbar.search')}
                        onClick={() => navigate('/explore')}
                        className="rounded-xl p-2 text-sky-400 transition-colors hover:bg-sky-400/10"
                    >
                        <Search size={22} />
                    </motion.button>

                    <motion.button
                        type="button"
                        whileHover={{ rotate: 30 }}
                        aria-label={t('navbar.theme')}
                        title={t('navbar.theme')}
                        className="rounded-xl p-2 text-yellow-400 transition-colors hover:bg-yellow-400/10"
                    >
                        <Sun size={22} />
                    </motion.button>

                    {isAuthenticated && user ? (
                        <>
                            <NavLink
                                to="/profile"
                                title={t('navbar.profile')}
                                className="flex items-center gap-2 rounded-xl border border-sky-400/20 bg-sky-400/10 px-3 py-2 text-sm font-semibold text-sky-400 transition-colors hover:bg-sky-400/20"
                            >
                                <User size={18} />

                                <span className="max-w-24 truncate">
                                    {user.name}
                                </span>
                            </NavLink>

                            {user.role === 'admin' && (
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        to="/admin"
                                        className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-orange-500 px-3 py-2 text-sm font-bold text-white shadow-lg shadow-orange-500/20"
                                    >
                                        <ShieldCheck size={18} />
                                        {t('navbar.admin')}
                                    </Link>
                                </motion.div>
                            )}

                            <motion.button
                                type="button"
                                onClick={handleLogout}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-red-400/30 px-3 py-2 text-sm font-semibold text-red-400 transition-colors hover:bg-red-400/10"
                            >
                                <LogOut size={18} />
                                {t('navbar.logout')}
                            </motion.button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className={({ isActive }) =>
                                    `flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                                        isActive
                                            ? 'text-orange-400'
                                            : 'hover:text-orange-400'
                                    }`
                                }
                            >
                                <LogIn size={18} />
                                {t('navbar.login')}
                            </NavLink>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    to="/register"
                                    className="flex items-center gap-2 whitespace-nowrap rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 px-5 py-3 text-sm font-bold shadow-lg shadow-violet-500/25"
                                >
                                    <UserPlus size={18} />
                                    {t('navbar.register')}
                                </Link>
                            </motion.div>
                        </>
                    )}
                </div>

                {/* Mobil menyu düyməsi */}
                <div className="flex items-center gap-2 2xl:hidden">

                    <div className="hidden sm:block">
                        <LanguageSwitcher />
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={mobileMenuLabel}
                        aria-expanded={menuOpen}
                        className="rounded-xl p-2 text-sky-400"
                    >
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

            </nav>

            {/* Mobil menyu */}
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-slate-900 px-6 py-5 2xl:hidden"
                >
                    <div className="flex flex-col gap-4">

                        <div className="flex items-center justify-between gap-3 rounded-xl bg-white/5 p-3">
                            <span className="text-sm font-semibold text-slate-300">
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
                                    `rounded-xl p-3 transition-colors ${
                                        isActive
                                            ? 'bg-lime-400/10 text-lime-400'
                                            : 'text-slate-300 hover:bg-white/5 hover:text-lime-400'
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

                        {isAuthenticated && user ? (
                            <>
                                <Link
                                    to="/profile"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/30 p-3 text-sky-400"
                                >
                                    <User size={18} />
                                    {user.name} — {t('navbar.profile')}
                                </Link>

                                {user.role === 'admin' && (
                                    <Link
                                        to="/admin"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 p-3 font-bold text-white"
                                    >
                                        <ShieldCheck size={18} />
                                        {t('navbar.admin')}
                                    </Link>
                                )}

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex items-center justify-center gap-2 rounded-xl border border-red-400/30 p-3 text-red-400"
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
                                    className="rounded-xl border border-sky-400/30 p-3 text-center text-sky-400"
                                >
                                    {t('navbar.login')}
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={() => setMenuOpen(false)}
                                    className="rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 p-3 text-center font-bold"
                                >
                                    {t('navbar.register')}
                                </Link>
                            </>
                        )}

                    </div>
                </motion.div>
            )}

        </motion.header>
    )
}

export default Navbar