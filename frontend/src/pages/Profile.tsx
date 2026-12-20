import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  User,
  Mail,
  ShieldCheck,
  MessageCircle,
  BookOpen,
  ArrowRight,
} from 'lucide-react'

import type { RootState } from '../app/store'

const translations = {
  az: {
    title: 'Mənim profilim',
    description: 'Şəxsi məlumatların və fəaliyyətlərin.',
    member: 'CLARIMENS üzvü',
    personal: 'Şəxsi məlumatlar',
    name: 'Ad və soyad',
    email: 'E-poçt ünvanı',
    role: 'Hesab növü',
    admin: 'Administrator',
    user: 'İstifadəçi',
    activities: 'Bilik və fəaliyyət',
    community: 'KNOWHUB',
    communityText: 'Suallar ver və müzakirələrə qoşul.',
    library: 'Bilik kitabxanası',
    libraryText: 'Yeni biliklər və məqalələr kəşf et.',
    unavailable: 'Məlumat mövcud deyil',
    loading: 'Profil yüklənir...',
  },

  en: {
    title: 'My profile',
    description: 'Your personal information and activities.',
    member: 'CLARIMENS member',
    personal: 'Personal information',
    name: 'Full name',
    email: 'Email address',
    role: 'Account type',
    admin: 'Administrator',
    user: 'User',
    activities: 'Knowledge and activity',
    community: 'KNOWHUB',
    communityText: 'Ask questions and join discussions.',
    library: 'Knowledge library',
    libraryText: 'Discover new knowledge and articles.',
    unavailable: 'Information unavailable',
    loading: 'Loading profile...',
  },

  ru: {
    title: 'Мой профиль',
    description: 'Ваши личные данные и активность.',
    member: 'Участник CLARIMENS',
    personal: 'Личные данные',
    name: 'Имя и фамилия',
    email: 'Электронная почта',
    role: 'Тип аккаунта',
    admin: 'Администратор',
    user: 'Пользователь',
    activities: 'Знания и активность',
    community: 'KNOWHUB',
    communityText: 'Задавайте вопросы и участвуйте в обсуждениях.',
    library: 'Библиотека знаний',
    libraryText: 'Открывайте новые знания и статьи.',
    unavailable: 'Информация недоступна',
    loading: 'Загрузка профиля...',
  },
}

function Profile() {
  const { i18n } = useTranslation()

  const { user } = useSelector(
    (state: RootState) => state.auth
  )

  const language = i18n.language.startsWith('ru')
    ? 'ru'
    : i18n.language.startsWith('en')
      ? 'en'
      : 'az'

  const text = translations[language]

  if (!user) {
    return (
      <main className="min-h-screen p-10">
        {text.loading}
      </main>
    )
  }

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  const email =
    'email' in user && typeof user.email === 'string'
      ? user.email
      : text.unavailable

  const fields = [
    {
      icon: User,
      label: text.name,
      value: user.name,
    },
    {
      icon: Mail,
      label: text.email,
      value: email,
    },
    {
      icon: ShieldCheck,
      label: text.role,
      value: user.role === 'admin'
        ? text.admin
        : text.user,
    },
  ]

  const activities = [
    {
      icon: MessageCircle,
      title: text.community,
      description: text.communityText,
      link: '/community',
    },
    {
      icon: BookOpen,
      title: text.library,
      description: text.libraryText,
      link: '/categories',
    },
  ]

  return (
    <main
      className="min-h-screen px-5 py-12 sm:px-10"
      style={{
        background: 'var(--cl-bg)',
        color: 'var(--cl-text)',
      }}
    >
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="mb-3 text-4xl font-bold">
            {text.title}
          </h1>

          <p style={{ color: 'var(--cl-muted)' }}>
            {text.description}
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-3xl border p-7 shadow-lg sm:p-10"
          style={{
            background: 'var(--cl-surface)',
            borderColor: 'var(--cl-border)',
          }}
        >
          <div className="flex flex-wrap items-center gap-6">

            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#245638] text-3xl font-bold text-white">
              {initials || 'C'}
            </div>

            <div className="min-w-0">
              <h2 className="break-words text-3xl font-bold">
                {user.name}
              </h2>

              <p
                className="mt-2"
                style={{ color: 'var(--cl-muted)' }}
              >
                {text.member}
              </p>
            </div>

          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8 rounded-3xl border p-7 shadow-md sm:p-10"
          style={{
            background: 'var(--cl-surface)',
            borderColor: 'var(--cl-border)',
          }}
        >
          <h2 className="mb-7 text-2xl font-bold">
            {text.personal}
          </h2>

          <div className="grid gap-5">

            {fields.map((field) => {
              const Icon = field.icon

              return (
                <div
                  key={field.label}
                  className="flex items-center gap-4 rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--cl-border)',
                  }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#245638] text-white">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="mb-1 text-sm"
                      style={{
                        color: 'var(--cl-muted)',
                      }}
                    >
                      {field.label}
                    </p>

                    <p className="break-words text-lg font-semibold">
                      {field.value}
                    </p>
                  </div>
                </div>
              )
            })}

          </div>
        </motion.section>

        <h2 className="mb-6 text-2xl font-bold">
          {text.activities}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">

          {activities.map((activity, index) => {
            const Icon = activity.icon

            return (
              <motion.div
                key={activity.link}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.25 + index * 0.1,
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={activity.link}
                  className="block h-full rounded-3xl border p-7 shadow-md"
                  style={{
                    background: 'var(--cl-surface)',
                    borderColor: 'var(--cl-border)',
                    color: 'var(--cl-text)',
                  }}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#245638] text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold">
                    {activity.title}
                  </h3>

                  <p style={{ color: 'var(--cl-muted)' }}>
                    {activity.description}
                  </p>

                  <ArrowRight
                    size={24}
                    className="mt-5 text-red-600"
                  />
                </Link>
              </motion.div>
            )
          })}

        </div>

      </div>
    </main>
  )
}

export default Profile