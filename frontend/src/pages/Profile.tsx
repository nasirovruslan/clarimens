import { useTranslation } from 'react-i18next'

const profileTranslations = {
  az: {
    title: 'Mənim profilim',
    description:
      'Şəxsi məlumatlarını və fəaliyyətlərini idarə et.',
  },

  en: {
    title: 'My profile',
    description:
      'Manage your personal information and activities.',
  },

  ru: {
    title: 'Мой профиль',
    description:
      'Управляйте личными данными и своей активностью.',
  },
}

function Profile() {
  const { i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const text = profileTranslations[language]

  return (
    <main className="min-h-screen bg-slate-950 p-10 text-white">

      <h1 className="text-4xl font-bold text-sky-400">
        {text.title}
      </h1>

      <p className="mt-4 text-slate-400">
        {text.description}
      </p>

    </main>
  )
}

export default Profile