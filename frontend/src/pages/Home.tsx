import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  BookOpen,
  Lightbulb,
  Users,
  Globe,
} from 'lucide-react'

const features = [
  {
    title: 'home.features.library.title',
    description: 'home.features.library.description',
    icon: BookOpen,
    link: '/categories',
  },
  {
    title: 'home.features.explanations.title',
    description: 'home.features.explanations.description',
    icon: Lightbulb,
    link: '/explore',
  },
  {
    title: 'home.features.community.title',
    description: 'home.features.community.description',
    icon: Users,
    link: '/community',
  },
  {
    title: 'home.features.discovery.title',
    description: 'home.features.discovery.description',
    icon: Globe,
    link: '/explore',
  },
]

const translations = {
  az: {
    title1: 'Öyrənmək yeni',
    title2: 'bir baxışdır.',
    library: 'Bilik kitabxanası',
    categories: 'Bilik kateqoriyaları',
    features: 'Bilik dünyasını kəşf et.',
  },
  en: {
    title1: 'Learning is a',
    title2: 'new perspective.',
    library: 'Knowledge library',
    categories: 'Knowledge categories',
    features: 'Discover the world of knowledge.',
  },
  ru: {
    title1: 'Обучение — это',
    title2: 'новый взгляд.',
    library: 'Библиотека знаний',
    categories: 'Категории знаний',
    features: 'Откройте мир знаний.',
  },
}

function Home() {
  const { t, i18n } = useTranslation()
  const reducedMotion = useReducedMotion()

  const language =
    i18n.language.startsWith('ru')
      ? 'ru'
      : i18n.language.startsWith('en')
        ? 'en'
        : 'az'

  const text = translations[language]

  return (
    <main
      className="relative min-h-screen overflow-hidden px-6"
      style={{
        background: 'var(--cl-bg, #cceab3)',
        color: 'var(--cl-text, #17351f)',
      }}
    >
      {/* Hərəkətli fon */}

      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? { opacity: 0.2 }
            : {
                x: [0, 80, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -left-48 top-0 h-[500px] w-[500px] rounded-full bg-white/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1480px]">

        {/* Ana səhifə */}

        <section className="grid min-h-[720px] items-center gap-12 pb-16 pt-24 lg:grid-cols-2">

          {/* Sol tərəf */}

          <div className="relative z-10">

            <motion.div
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.15,
              }}
              className="mb-7 flex items-center gap-3 font-bold tracking-[0.25em]"
            >
              <motion.span
                animate={
                  reducedMotion
                    ? { scale: 1 }
                    : { scale: [1, 1.35, 1] }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="h-3 w-3 rounded-full bg-red-600"
              />

              CLARIMENS
            </motion.div>

            <h1
              className="text-5xl leading-[1.08] tracking-tight sm:text-7xl lg:text-[84px]"
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 1.05,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {text.title1}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 1.05,
                    delay: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {text.title2}
                </motion.span>
              </span>
            </h1>

            <motion.h2
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.7,
              }}
              className="mt-7 text-xl font-semibold sm:text-2xl"
              translate="no"
            >
              Knowledge Made Clear.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.85,
              }}
              className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl"
              style={{
                color: 'var(--cl-muted, #36583c)',
              }}
            >
              {t('home.description')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1,
              }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.045, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-4 rounded-2xl px-7 py-5 font-bold shadow-md"
                  style={{
                    background: 'var(--cl-primary, #21452c)',
                    color: 'var(--cl-button-text, #ffffff)',
                  }}
                >
                  {t('home.startExploring')}
                  <ArrowRight size={22} />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.045, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/categories"
                  className="inline-flex items-center rounded-2xl border px-7 py-5 font-semibold"
                  style={{
                    borderColor: 'currentColor',
                  }}
                >
                  {text.categories}
                </Link>
              </motion.div>
            </motion.div>

          </div>

          {/* Sağ tərəf — beyin animasiyası */}

          <div className="relative mx-auto flex min-h-[430px] w-full max-w-[620px] items-center justify-center sm:min-h-[590px]">

            <motion.div
              aria-hidden="true"
              initial={{
                opacity: 0,
                scale: 0.7,
                y: 100,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 1.3,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-[7%] inset-y-0 overflow-hidden border"
              style={{
                borderRadius: '48% 48% 28px 28px',
                background:
                  'linear-gradient(145deg, #ffffff28, #71a34b25)',
                borderColor: '#547b4f35',
              }}
            >
              <div
                className="absolute inset-6 border"
                style={{
                  borderRadius: '48% 48% 20px 20px',
                  borderColor: '#547b4f25',
                }}
              />

              <div
                className="absolute inset-12 border"
                style={{
                  borderRadius: '48% 48% 16px 16px',
                  borderColor: '#547b4f20',
                }}
              />
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 220,
                scale: 0.65,
                rotate: -18,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: 0,
              }}
              transition={{
                duration: 1.5,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex w-full justify-center"
            >
              <motion.img
                src="/brain-transparent.png"
                alt="CLARIMENS"
                draggable={false}
                animate={
                  reducedMotion
                    ? { y: 0, rotate: 0 }
                    : {
                        y: [0, -20, 0],
                        rotate: [-1.5, 1.5, -1.5],
                      }
                }
                transition={{
                  duration: 4.5,
                  delay: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-auto w-[65%] max-w-[350px] select-none object-contain"
                style={{
                  filter:
                    'drop-shadow(0 28px 25px rgba(25, 55, 20, 0.18))',
                  animation: 'none',
                }}
              />
            </motion.div>

            {/* Bilik kitabxanası kartı */}

            <motion.div
              initial={{
                opacity: 0,
                x: -150,
                y: -35,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              transition={{
                duration: 1.1,
                delay: 1.15,
              }}
              className="absolute left-0 top-[12%] z-20"
            >
              <motion.div
                animate={
                  reducedMotion
                    ? { y: 0 }
                    : { y: [0, -9, 0] }
                }
                transition={{
                  duration: 4,
                  delay: 2.3,
                  repeat: Infinity,
                }}
                whileHover={{ scale: 1.07 }}
              >
                <Link
                  to="/categories"
                  className="flex items-center gap-3 rounded-2xl border border-white/40 bg-white/75 px-5 py-5 text-sm font-semibold text-[#21452c] shadow-xl backdrop-blur-xl sm:text-base"
                >
                  <BookOpen size={26} />
                  {text.library}
                </Link>
              </motion.div>
            </motion.div>

            {/* KNOWHUB kartı */}

            <motion.div
              initial={{
                opacity: 0,
                x: 150,
                y: 40,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              transition={{
                duration: 1.1,
                delay: 1.35,
              }}
              className="absolute bottom-[12%] right-0 z-20"
            >
              <motion.div
                animate={
                  reducedMotion
                    ? { y: 0 }
                    : { y: [0, 9, 0] }
                }
                transition={{
                  duration: 4,
                  delay: 2.5,
                  repeat: Infinity,
                }}
                whileHover={{ scale: 1.07 }}
              >
                <Link
                  to="/community"
                  className="flex items-center gap-3 rounded-2xl bg-[#21452c] px-6 py-5 font-bold text-white shadow-xl"
                >
                  <Users size={25} />
                  KNOWHUB
                </Link>
              </motion.div>
            </motion.div>

          </div>
        </section>

        {/* Aşağıdakı bölmələr scroll zamanı animasiya ilə açılır */}

        <section
          id="features"
          className="border-t pb-20 pt-20"
          style={{
            borderColor: 'var(--cl-border, #9dbd8c)',
          }}
        >

          <motion.h2
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-12 text-4xl sm:text-5xl"
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            {text.features}
          </motion.h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature, index) => {
              const Icon = feature.icon

              return (
                <motion.article
                  key={feature.title}
                  initial={{
                    opacity: 0,
                    y: 90,
                    x: index % 2 === 0 ? -45 : 45,
                    scale: 0.9,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.85,
                    delay: index * 0.13,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -12,
                    scale: 1.025,
                  }}
                  className="group"
                >
                  <Link
                    to={feature.link}
                    className="flex h-full min-h-[275px] flex-col rounded-3xl border p-7 shadow-sm transition-shadow hover:shadow-xl"
                    style={{
                      background: 'var(--cl-surface, #e0f0cc)',
                      borderColor: 'var(--cl-border, #abc998)',
                    }}
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#21452c] text-white">
                      <Icon size={28} />
                    </div>

                    <h3 className="mb-4 text-xl font-bold">
                      {t(feature.title)}
                    </h3>

                    <p
                      className="mb-6 leading-relaxed"
                      style={{
                        color: 'var(--cl-muted, #36583c)',
                      }}
                    >
                      {t(feature.description)}
                    </p>

                    <ArrowRight
                      size={23}
                      className="mt-auto text-red-600 transition-transform group-hover:translate-x-2"
                    />
                  </Link>
                </motion.article>
              )
            })}

          </div>
        </section>

        <footer
          className="border-t py-8 text-center text-sm"
          style={{
            borderColor: 'var(--cl-border, #9dbd8c)',
          }}
        >
          © 2026 CLARIMENS — Knowledge Made Clear.
        </footer>

      </div>
    </main>
  )
}

export default Home