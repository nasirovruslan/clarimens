import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import {
    Brain,
    Search,
    Sun,
    Menu,
    X,
    LogIn,
    UserPlus,
} from 'lucide-react'

const navLinks = [
    { title: 'Ana səhifə', href: '/' },
    { title: 'Kəşf et', href: '/explore' },
    { title: 'Kateqoriyalar', href: '/categories' },
    { title: 'KNOWHUB', href: '/community' },
]

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <motion.header
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 text-white backdrop-blur-xl"
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">

                {/* Loqo */}
                <Link to="/" className="flex items-center gap-3">
                    <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 shadow-lg shadow-violet-500/30"
                    >
                        <Brain size={27} />
                    </motion.div>

                    <span className="bg-linear-to-r from-sky-400 via-violet-400 to-lime-400 bg-clip-text text-xl font-black text-transparent">
                        CLARIMENS
                    </span>
                </Link>

                {/* Əsas menyu */}
                <div className="hidden items-center gap-6 lg:flex">
                    {navLinks.map((link) => (
                        <motion.div
                            key={link.title}
                            whileHover={{ y: -2 }}
                        >
                            <NavLink
                                to={link.href}
                                end={link.href === '/'}
                                className={`text-slate-300 transition-colors hover:text-lime-400 ${link.href === '/'
                                        ?  'text-lg font-bold'
                                        : 'text-sm font-medium'
                                    }`}
                            >
                                {link.title}
                            </NavLink>
                        </motion.div>
                    ))}
                </div>

                {/* Sağ tərəfdəki düymələr */}
                <div className="hidden items-center gap-3 lg:flex">

                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.12 }}
                        aria-label="Axtarış"
                        className="rounded-xl p-2 text-sky-400 transition-colors hover:bg-sky-400/10"
                    >
                        <Search size={22} />
                    </motion.button>

                    <motion.button
                        type="button"
                        whileHover={{ rotate: 30 }}
                        aria-label="Rəng rejimi"
                        className="rounded-xl p-2 text-yellow-400 transition-colors hover:bg-yellow-400/10"
                    >
                        <Sun size={22} />
                    </motion.button>

                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-orange-400' : 'hover:text-orange-400'
                            }`
                        }
                    >
                        <LogIn size={18} />
                        Giriş
                    </NavLink>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link
                            to="/register"
                            className="flex items-center gap-2 rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 px-5 py-3 text-sm font-bold shadow-lg shadow-violet-500/25"
                        >
                            <UserPlus size={18} />
                            Qeydiyyat
                        </Link>
                    </motion.div>

                </div>

                {/* Mobil menyu düyməsi */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Mobil menyu"
                    aria-expanded={menuOpen}
                    className="rounded-xl p-2 text-sky-400 lg:hidden"
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </nav>

            {/* Mobil menyu */}
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-t border-white/10 bg-slate-900 px-6 py-5 lg:hidden"
                >
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.title}
                                to={link.href}
                                end={link.href === '/'}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-xl p-3 transition-colors ${isActive
                                        ? 'bg-lime-400/10 text-lime-400'
                                        : 'text-slate-300 hover:bg-white/5 hover:text-lime-400'
                                    }`
                                }
                            >
                                {link.title}
                            </NavLink>
                        ))}

                        <Link
                            to="/login"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-xl border border-sky-400/30 p-3 text-center text-sky-400"
                        >
                            Giriş
                        </Link>

                        <Link
                            to="/register"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 p-3 text-center font-bold"
                        >
                            Qeydiyyat
                        </Link>
                    </div>
                </motion.div>
            )}

        </motion.header>
    )
}

export default Navbar