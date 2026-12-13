import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  Brain,
  BookOpen,
  Sparkles,
  Globe,
  Lightbulb,
  Users,
} from 'lucide-react'

const features = [
  {
    title: 'home.features.library.title',
    description: 'home.features.library.description',
    icon: BookOpen,
    color: 'bg-sky-400',
  },
  {
    title: 'home.features.explanations.title',
    description: 'home.features.explanations.description',
    icon: Lightbulb,
    color: 'bg-yellow-400',
  },
  {
    title: 'home.features.community.title',
    description: 'home.features.community.description',
    icon: Users,
    color: 'bg-lime-400',
  },
  {
    title: 'home.features.discovery.title',
    description: 'home.features.discovery.description',
    icon: Globe,
    color: 'bg-orange-400',
  },
]

function Home() {
  const { t } = useTranslation()

  return (
    <>

      <main className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-16 text-white">

        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -70, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-cyan-500/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">

          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-linear-to-br from-indigo-500 to-violet-600 shadow-2xl shadow-violet-500/40"
            >
              <Brain size={52} />
            </motion.div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-violet-300">
              <Sparkles size={18} />
              {t('home.badge')}
            </div>

            <h1
              translate="no"
              className="bg-linear-to-r from-sky-400 via-violet-400 to-lime-400 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-7xl lg:text-8xl"
            >
              CLARIMENS
            </h1>

            <h2
              translate="no"
              className="mt-5 text-2xl font-semibold sm:text-3xl"
            >
              Knowledge Made Clear.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
              {t('home.description')}
            </p>

            <motion.a
              href="#features"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 inline-block rounded-2xl bg-linear-to-r from-indigo-500 to-violet-600 px-8 py-4 font-bold shadow-xl shadow-indigo-500/30"
            >
              {t('home.startExploring')}
            </motion.a>

          </motion.section>

          <section
            id="features"
            className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >

            {features.map((feature, index) => {
              const Icon = feature.icon

              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >

                  <div
                    className={`${feature.color} mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-slate-950`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold">
                    {t(feature.title)}
                  </h3>

                  <p className="leading-relaxed text-slate-400">
                    {t(feature.description)}
                  </p>

                </motion.article>
              )
            })}

          </section>

          <footer className="mt-20 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
            © 2026 <span translate="no">CLARIMENS</span> – <span translate="no">Knowledge Made Clear.</span>
          </footer>

        </div>
      </main>
    </>
  )
}

export default Home