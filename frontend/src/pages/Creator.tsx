import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'

const translations = {
  az: {
    badge: 'CLARIMENS — Layihənin müəllifi',
    name: 'Ruslan Nəsirov',
    profession: 'Frontend Developer',
    location: 'Bakı, Azərbaycan',
    about: 'Haqqımda',
    description:
      'İnformasiya texnologiyaları üzrə ali təhsilli, müasir veb texnologiyaları istiqamətində inkişaf edən frontend developer. Funksional və istifadəçi yönümlü veb tətbiqlərin hazırlanması ilə məşğulam.',
    education: 'Təhsil',
    university: 'Lənkəran Dövlət Universiteti',
    faculty: 'İnformasiya və hesablama texnologiyaları fakültəsi',
    speciality:
      'Avtomatlaşdırılmış sistemlərin və hesablama texnikasının proqram təminatı',
    degree: 'Bakalavr · 2006–2010',
    training: 'Peşəkar hazırlıq',
    academy: 'AlievsSpace Academy',
    course: 'Frontend proqramlaşdırma üzrə hazırlıq',
    skills: 'Texniki bacarıqlar',
    project: 'Əsas layihə',
    projectDescription:
      'CLARIMENS — mürəkkəb bilikləri sadə və anlaşılan formada təqdim edən üçdilli bilik və kollektiv öyrənmə platforması.',
    github: 'GitHub profilim',
    repository: 'Layihənin mənbə kodu',
  },

  en: {
    badge: 'CLARIMENS — Project Creator',
    name: 'Ruslan Nasirov',
    profession: 'Frontend Developer',
    location: 'Baku, Azerbaijan',
    about: 'About Me',
    description:
      'Frontend developer with a university education in information technology and a focus on modern web development. Interested in building functional and user-oriented web applications.',
    education: 'Education',
    university: 'Lankaran State University',
    faculty: 'Faculty of Information and Computing Technologies',
    speciality:
      'Software for Automated Systems and Computer Engineering',
    degree: "Bachelor's Degree · 2006–2010",
    training: 'Professional Training',
    academy: 'AlievsSpace Academy',
    course: 'Frontend development training',
    skills: 'Technical Skills',
    project: 'Featured Project',
    projectDescription:
      'CLARIMENS is a multilingual knowledge and collaborative learning platform designed to make complex information clear and accessible.',
    github: 'My GitHub Profile',
    repository: 'Project Source Code',
  },
}

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Redux Toolkit',
  'RTK Query',
  'React Router',
  'Git',
  'GitHub',
]

const projectStack = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Redux Toolkit',
  'RTK Query',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'REST API',
  'JWT',
]

function Creator() {
  const { i18n } = useTranslation()

  const [language, setLanguage] = useState<'az' | 'en'>(
    i18n.resolvedLanguage === 'az' ? 'az' : 'en'
  )

  const text = translations[language]

  return (
    <main
      lang={language}
      className="min-h-screen bg-slate-950 px-4 py-12 text-white sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Dil seçimi */}
        <div className="mb-6 flex justify-end">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900 p-2">

            {(['az', 'en'] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={language === item}
                onClick={() => setLanguage(item)}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                  language === item
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}

          </div>
        </div>

        {/* Əsas profil */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-sky-400/20 bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-10"
        >
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">

            <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-3xl border border-sky-400/30 bg-sky-400/10 text-5xl font-black text-sky-400">
              RN
            </div>

            <div>
              <span className="text-sm font-semibold text-lime-400">
                {text.badge}
              </span>

              <h1 className="mt-3 text-4xl font-black sm:text-5xl">
                {text.name}
              </h1>

              <p className="mt-3 text-xl font-semibold text-sky-400">
                {text.profession}
              </p>

              <p className="mt-4 text-slate-400">
                {text.location}
              </p>

              <a
                href="https://github.com/nasirovruslan"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold transition-colors hover:bg-indigo-500"
              >
                {text.github} ↗
              </a>
            </div>

          </div>
        </motion.section>

        {/* Haqqımda */}
        <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-6 sm:p-8">

          <h2 className="text-2xl font-bold text-sky-400">
            {text.about}
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            {text.description}
          </p>

        </section>

        {/* Təhsil */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">

          <section className="rounded-2xl border border-white/10 bg-slate-900 p-6 sm:p-8">

            <h2 className="text-2xl font-bold text-violet-400">
              {text.education}
            </h2>

            <h3 className="mt-6 text-xl font-bold text-sky-400">
              {text.university}
            </h3>

            <p className="mt-3 text-slate-300">
              {text.faculty}
            </p>

            <p className="mt-3 leading-7 text-slate-400">
              {text.speciality}
            </p>

            <p className="mt-5 font-semibold text-lime-400">
              {text.degree}
            </p>

          </section>

          <section className="rounded-2xl border border-white/10 bg-slate-900 p-6 sm:p-8">

            <h2 className="text-2xl font-bold text-violet-400">
              {text.training}
            </h2>

            <h3 className="mt-6 text-xl font-bold text-sky-400">
              {text.academy}
            </h3>

            <p className="mt-3 leading-7 text-slate-300">
              {text.course}
            </p>

          </section>

        </div>

        {/* Texniki bacarıqlar */}
        <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-6 sm:p-8">

          <h2 className="text-2xl font-bold text-sky-400">
            {text.skills}
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">

            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-sky-400/20 bg-sky-400/10 px-4 py-3 text-sm font-semibold text-sky-300"
              >
                {skill}
              </span>
            ))}

          </div>

        </section>

        {/* CLARIMENS layihəsi */}
        <section className="mt-8 rounded-2xl border border-violet-400/20 bg-linear-to-br from-slate-900 to-indigo-950 p-6 sm:p-8">

          <h2 className="text-2xl font-bold text-violet-400">
            {text.project}
          </h2>

          <h3 className="mt-6 text-3xl font-black text-sky-400">
            CLARIMENS
          </h3>

          <p className="mt-2 font-semibold text-lime-400">
            Knowledge Made Clear
          </p>

          <p className="mt-5 leading-8 text-slate-300">
            {text.projectDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">

            {projectStack.map((technology) => (
              <span
                key={technology}
                className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300"
              >
                {technology}
              </span>
            ))}

          </div>

          <a
            href="https://github.com/nasirovruslan/clarimens"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center rounded-xl bg-violet-600 px-5 py-3 font-semibold transition-colors hover:bg-violet-500"
          >
            {text.repository} ↗
          </a>

        </section>

        <footer className="mt-12 border-t border-white/10 py-6 text-center text-sm text-slate-500">
          © 2026 Ruslan Nasirov — CLARIMENS
        </footer>

      </div>
    </main>
  )
}

export default Creator