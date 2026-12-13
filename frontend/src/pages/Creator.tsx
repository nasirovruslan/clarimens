import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'

type Language = 'az' | 'en' | 'ru'

const translations = {
  az: {
    badge: 'CLARIMENS — Layihənin müəllifi',
    name: 'Ruslan Nəsirov Arif oğlu',
    profession: 'Full-Stack Web Developer',
    location: 'Bakı, Azərbaycan',
    print: 'CV-ni PDF kimi saxla',
    personal: 'Şəxsi məlumatlar',
    birth: 'Doğum tarixi',
    residence: 'Yaşadığı şəhər',
    registration: 'Qeydiyyat ünvanı',
    registrationValue: 'Lənkəran rayonu, Xolmili kəndi',
    marital: 'Ailə vəziyyəti',
    maritalValue: 'Subay',
    contact: 'Əlaqə məlumatları',
    phone: 'Telefon',
    about: 'Haqqımda',
    description:
      'Müasir veb texnologiyaları və proqram təminatının hazırlanması sahəsində praktiki biliklərə malikəm. Frontend və backend texnologiyalarından istifadə edərək funksional, müasir və istifadəçi yönümlü veb tətbiqlər hazırlayıram. Verilənlər bazası, API inteqrasiyası, autentifikasiya və veb layihələrin internetdə yayımlanması istiqamətlərində praktiki təcrübə qazanmışam.',
    objective: 'Karyera məqsədim',
    objectiveText:
      'Full-Stack proqramlaşdırma sahəsində peşəkar bacarıqlarımı inkişaf etdirmək, innovativ layihələr üzərində çalışmaq və müasir texnologiyalar vasitəsilə faydalı rəqəmsal məhsullar yaratmaq.',
    education: 'Təhsil',
    university: 'Lənkəran Dövlət Universiteti',
    faculty: 'İnformasiya və hesablama texnikası fakültəsi',
    speciality:
      'Avtomatlaşdırılmış sistemlərin və hesablama texnikasının proqram təminatı',
    degree: 'Bakalavr — Əyani təhsil',
    training: 'Peşəkar təlim',
    course: 'Frontend proqramlaşdırma təlimi',
    completed: 'Təlimi bitirib',
    military: 'Hərbi xidmət',
    militaryPosition: 'Baş planşetçi',
    militaryStatus: 'Hərbi mükəlləfiyyətli',
    militaryCompleted: 'Hərbi xidmətini başa vurub',
    skills: 'Texniki bacarıqlar',
    frontend: 'Frontend proqramlaşdırma',
    backend: 'Backend proqramlaşdırma',
    database: 'Verilənlər bazası',
    api: 'API və məlumat mübadiləsi',
    security: 'Təhlükəsizlik',
    tools: 'Proqramlaşdırma alətləri',
    deployment: 'Versiya nəzarəti və deploy',
    international: 'Çoxdilli veb sistemlər',
    projects: 'Layihələr və portfolio',
    mainProject: 'Əsas layihə',
    projectDescription:
      'Mürəkkəb anlayışları sadə dildə izah edən və kollektiv bilik mübadiləsini təmin edən çoxdilli Full-Stack veb platforması. Məqalələr, kateqoriyalar, sual-cavab sistemi, istifadəçi qeydiyyatı, autentifikasiya və ayrıca admin panelini əhatə edir.',
    rtkDescription:
      'RTK Query vasitəsilə API-dən məhsul məlumatlarının əldə edilməsi və dinamik məhsul kartlarının hazırlanması.',
    cardsDescription:
      'React komponentləri, props və dinamik siyahılar əsasında hazırlanmış məhsul kartları.',
    formDescription:
      'React və Tailwind CSS vasitəsilə hazırlanmış qeydiyyat forması.',
    live: 'Sayta keç',
    repository: 'Mənbə kodu',
    hobbies: 'Hobbilər',
    hobbyItems: [
      'Şeir yazmaq.',
      'Fəlsəfə, macəra və detektiv tipli kitablar oxumaq.',
      'Boş vaxtlarımda idman etmək.',
      'Açıq havada intellektual insanlarla söhbət edərək yürüş etmək.',
    ],
    footer: 'Bütün hüquqlar qorunur.',
  },

  en: {
    badge: 'CLARIMENS — Project Creator',
    name: 'Ruslan Nasirov',
    profession: 'Full-Stack Web Developer',
    location: 'Baku, Azerbaijan',
    print: 'Save CV as PDF',
    personal: 'Personal Information',
    birth: 'Date of Birth',
    residence: 'City of Residence',
    registration: 'Registered Address',
    registrationValue: 'Kholmili village, Lankaran district',
    marital: 'Marital Status',
    maritalValue: 'Single',
    contact: 'Contact Information',
    phone: 'Phone',
    about: 'About Me',
    description:
      'I have practical knowledge of modern web technologies and software development. I build functional, modern and user-oriented web applications using frontend and backend technologies. I have gained practical experience in databases, API integration, authentication and web application deployment.',
    objective: 'Career Objective',
    objectiveText:
      'To develop my professional skills in Full-Stack development, work on innovative projects and create useful digital products using modern technologies.',
    education: 'Education',
    university: 'Lankaran State University',
    faculty: 'Faculty of Information and Computing Technology',
    speciality:
      'Software of Automated Systems and Computing Technology',
    degree: 'Bachelor’s Degree — Full-time Education',
    training: 'Professional Training',
    course: 'Frontend Development Training',
    completed: 'Training completed',
    military: 'Military Service',
    militaryPosition: 'Senior Plotting Operator',
    militaryStatus: 'Liable for military service',
    militaryCompleted: 'Military service completed',
    skills: 'Technical Skills',
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    database: 'Database Management',
    api: 'API and Data Exchange',
    security: 'Security',
    tools: 'Development Tools',
    deployment: 'Version Control and Deployment',
    international: 'Multilingual Web Systems',
    projects: 'Projects and Portfolio',
    mainProject: 'Featured Project',
    projectDescription:
      'A multilingual Full-Stack web platform that explains complex concepts in simple language and enables collaborative knowledge sharing. It includes articles, categories, a question-and-answer system, user registration, authentication and a dedicated admin dashboard.',
    rtkDescription:
      'Fetching product data from an API using RTK Query and building dynamic product cards.',
    cardsDescription:
      'Product cards built using React components, props and dynamic lists.',
    formDescription:
      'A registration form developed using React and Tailwind CSS.',
    live: 'Visit Website',
    repository: 'Source Code',
    hobbies: 'Hobbies',
    hobbyItems: [
      'Writing poetry.',
      'Reading philosophy, adventure and detective books.',
      'Doing sports in my free time.',
      'Walking outdoors while having conversations with intellectual people.',
    ],
    footer: 'All rights reserved.',
  },

  ru: {
    badge: 'CLARIMENS — Автор проекта',
    name: 'Руслан Насиров Ариф оглы',
    profession: 'Full-Stack веб-разработчик',
    location: 'Баку, Азербайджан',
    print: 'Сохранить резюме в PDF',
    personal: 'Личные данные',
    birth: 'Дата рождения',
    residence: 'Город проживания',
    registration: 'Адрес регистрации',
    registrationValue: 'Ленкоранский район, село Холмили',
    marital: 'Семейное положение',
    maritalValue: 'Не женат',
    contact: 'Контактная информация',
    phone: 'Телефон',
    about: 'Обо мне',
    description:
      'Обладаю практическими знаниями современных веб-технологий и разработки программного обеспечения. Создаю функциональные, современные и удобные веб-приложения с использованием frontend- и backend-технологий. Имею практический опыт работы с базами данных, интеграцией API, аутентификацией и развёртыванием веб-приложений.',
    objective: 'Карьерная цель',
    objectiveText:
      'Развивать профессиональные навыки в области Full-Stack разработки, работать над инновационными проектами и создавать полезные цифровые продукты с использованием современных технологий.',
    education: 'Образование',
    university: 'Ленкоранский государственный университет',
    faculty: 'Факультет информационной и вычислительной техники',
    speciality:
      'Программное обеспечение автоматизированных систем и вычислительной техники',
    degree: 'Бакалавриат — Очная форма обучения',
    training: 'Профессиональное обучение',
    course: 'Обучение Frontend-разработке',
    completed: 'Обучение завершено',
    military: 'Военная служба',
    militaryPosition: 'Старший планшетист',
    militaryStatus: 'Военнообязанный',
    militaryCompleted: 'Военная служба завершена',
    skills: 'Технические навыки',
    frontend: 'Frontend-разработка',
    backend: 'Backend-разработка',
    database: 'Базы данных',
    api: 'API и обмен данными',
    security: 'Безопасность',
    tools: 'Инструменты разработки',
    deployment: 'Контроль версий и развёртывание',
    international: 'Многоязычные веб-системы',
    projects: 'Проекты и портфолио',
    mainProject: 'Основной проект',
    projectDescription:
      'Многоязычная Full-Stack веб-платформа, объясняющая сложные понятия простым языком и обеспечивающая коллективный обмен знаниями. Включает статьи, категории, систему вопросов и ответов, регистрацию пользователей, аутентификацию и отдельную панель администратора.',
    rtkDescription:
      'Получение данных о товарах через API с помощью RTK Query и создание динамических карточек товаров.',
    cardsDescription:
      'Карточки товаров на основе компонентов React, props и динамических списков.',
    formDescription:
      'Форма регистрации, разработанная с использованием React и Tailwind CSS.',
    live: 'Перейти на сайт',
    repository: 'Исходный код',
    hobbies: 'Хобби',
    hobbyItems: [
      'Написание стихов.',
      'Чтение философских, приключенческих и детективных книг.',
      'Занятия спортом в свободное время.',
      'Прогулки на свежем воздухе с интеллектуальными людьми за беседой.',
    ],
    footer: 'Все права защищены.',
  },
}

const sectionClass =
  'cv-section rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl sm:p-8'

const headingClass =
  'mb-6 border-l-4 border-amber-400 pl-4 text-xl font-bold text-white sm:text-2xl'

const linkClass =
  'inline-flex items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-sm font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-slate-950'

const Creator = () => {
  const { i18n } = useTranslation()

  const currentLanguage = i18n.resolvedLanguage || i18n.language

  const language: Language =
    currentLanguage?.startsWith('en')
      ? 'en'
      : currentLanguage?.startsWith('ru')
        ? 'ru'
        : 'az'

  const t = translations[language]

  const personalInformation = [
    { label: t.birth, value: '12.08.1989' },
    { label: t.residence, value: t.location },
    { label: t.registration, value: t.registrationValue },
    { label: t.marital, value: t.maritalValue },
  ]

  const contacts = [
    {
      icon: '☎',
      label: t.phone,
      value: '+994 51 865 29 19',
      href: 'tel:+994518652919',
    },
    {
      icon: '◉',
      label: 'WhatsApp',
      value: '+994 51 865 29 19',
      href: 'https://wa.me/994518652919',
    },
    {
      icon: '➤',
      label: 'Telegram',
      value: '+994 51 865 29 19',
      href: 'https://t.me/+994518652919',
    },
    {
      icon: '✉',
      label: 'Email',
      value: 'ruslan-nasirov89@mail.ru',
      href: 'mailto:ruslan-nasirov89@mail.ru',
    },
    {
      icon: '✉',
      label: 'Gmail',
      value: 'ruslannasirov6@gmail.com',
      href: 'mailto:ruslannasirov6@gmail.com',
    },
    {
      icon: '⌘',
      label: 'GitHub',
      value: 'nasirovruslan',
      href: 'https://github.com/nasirovruslan',
    },
    {
      icon: 'in',
      label: 'LinkedIn',
      value: 'Ruslan Nasirov',
      href: '',
    },
  ]

  const skillGroups = [
    {
      icon: '⌨',
      title: t.frontend,
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Motion',
        'Responsive Design',
        'React Router',
        'Redux Toolkit',
        'RTK Query',
      ],
    },
    {
      icon: '⚙',
      title: t.backend,
      items: ['Node.js', 'Express.js'],
    },
    {
      icon: '▤',
      title: t.database,
      items: ['PostgreSQL', 'SQL', 'pgAdmin'],
    },
    {
      icon: '⇄',
      title: t.api,
      items: ['REST API', 'HTTP', 'JSON', 'CRUD'],
    },
    {
      icon: '◇',
      title: t.security,
      items: [
        'JWT',
        'bcrypt',
        'Authentication',
        'Authorization',
        'CORS',
        'Role-Based Access Control',
      ],
    },
    {
      icon: '⌘',
      title: t.tools,
      items: ['VS Code', 'Vite', 'npm', 'PowerShell'],
    },
    {
      icon: '↗',
      title: t.deployment,
      items: ['Git', 'GitHub', 'Vercel', 'Render'],
    },
    {
      icon: '◎',
      title: t.international,
      items: ['i18next', 'Localization', 'Internationalization'],
    },
  ]

  const projects = [
    {
      name: 'RTK Products',
      description: t.rtkDescription,
      stack: ['React', 'Redux Toolkit', 'RTK Query', 'REST API'],
      repository: 'https://github.com/nasirovruslan/rtk-products',
    },
    {
      name: 'Product Cards',
      description: t.cardsDescription,
      stack: ['React', 'JavaScript', 'CSS', 'Props'],
      repository: 'https://github.com/nasirovruslan/product-cards',
    },
    {
      name: 'React Registration Form',
      description: t.formDescription,
      stack: ['React', 'Tailwind CSS', 'JavaScript'],
      repository:
        'https://github.com/nasirovruslan/react-registration-form',
    },
  ]

  const projectStack = [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Redux Toolkit',
    'RTK Query',
    'React Router',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'REST API',
    'JWT',
    'bcrypt',
    'i18next',
    'Vercel',
    'Render',
  ]

  return (
    <main
      id="creator-cv"
      lang={language}
      className="min-h-screen bg-slate-950 px-4 py-10 text-slate-200 sm:px-6 lg:py-16"
    >
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          html, body {
            background: white !important;
            height: auto !important;
            overflow: visible !important;
          }

          body * {
            visibility: hidden !important;
          }

          #creator-cv,
          #creator-cv * {
            visibility: visible !important;
          }

          #creator-cv {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            min-height: 0 !important;
            padding: 0 !important;
            background: white !important;
            color: #172033 !important;
          }

          #creator-cv * {
            color: #172033 !important;
            box-shadow: none !important;
            text-shadow: none !important;
            background: transparent !important;
          }

          #creator-cv .no-print {
            display: none !important;
          }

          #creator-cv .cv-section {
            background: white !important;
            border: 1px solid #cbd5e1 !important;
            padding: 14px !important;
            margin-bottom: 12px !important;
          }

          #creator-cv .cv-hero,
          #creator-cv .cv-skill-card {
            break-inside: avoid;
          }

          #creator-cv .cv-layout {
            display: block !important;
          }

          #creator-cv img {
            max-height: 160px !important;
            width: auto !important;
          }

          #creator-cv a {
            text-decoration: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">

        {/* Language and PDF controls */}

        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">

          <div className="flex gap-2 rounded-xl border border-slate-700 bg-slate-900 p-1.5">

            {(['az', 'en', 'ru'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => {
                  void i18n.changeLanguage(lang)
                }}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                  language === lang
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}

          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
          >
            ↓ {t.print}
          </button>

        </div>

        {/* Profile */}

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="cv-hero cv-section relative mb-8 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800"
        >

          <div className="no-print pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-8 md:flex-row">

            <div className="shrink-0 rounded-2xl border-2 border-amber-400/70 bg-slate-950 p-2 shadow-2xl">

              <img
                src={`${import.meta.env.BASE_URL}profile.jpeg`}
                alt={t.name}
                className="h-72 w-56 rounded-xl object-cover object-top sm:h-80 sm:w-64"
              />

            </div>

            <div className="flex-1 text-center md:text-left">

              <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-amber-300">
                {t.badge}
              </span>

              <h1 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                {t.name}
              </h1>

              <h2 className="mt-4 text-xl font-semibold text-amber-400 sm:text-2xl lg:text-3xl">
                {t.profession}
              </h2>

              <p className="mt-4 text-base text-slate-400">
                ◉ {t.location}
              </p>

              <div className="no-print mt-7 flex flex-wrap justify-center gap-3 md:justify-start">

                <a
                  href="https://github.com/nasirovruslan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  GitHub ↗
                </a>

                <a
                  href="https://wa.me/994518652919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp ↗
                </a>

                <a
                  href="mailto:ruslannasirov6@gmail.com"
                  className={linkClass}
                >
                  Email ✉
                </a>

              </div>

            </div>

          </div>

        </motion.section>

        {/* CV layout */}

        <div className="cv-layout grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">

          {/* Sidebar */}

          <aside className="space-y-8">

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.personal}</h2>

              <dl className="space-y-5">

                {personalInformation.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-slate-700/60 pb-4 last:border-0 last:pb-0"
                  >

                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </dt>

                    <dd className="mt-2 text-sm font-medium leading-relaxed text-white">
                      {item.value}
                    </dd>

                  </div>
                ))}

              </dl>

            </section>

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.contact}</h2>

              <div className="space-y-5">

                {contacts.map((contact) => (
                  <div
                    key={contact.label}
                    className="flex items-start gap-3"
                  >

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 font-bold text-amber-400">
                      {contact.icon}
                    </span>

                    <div className="min-w-0">

                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {contact.label}
                      </p>

                      {contact.href ? (
                        <a
                          href={contact.href}
                          target={
                            contact.href.startsWith('https')
                              ? '_blank'
                              : undefined
                          }
                          rel="noopener noreferrer"
                          className="mt-1 block break-all text-sm text-white transition hover:text-amber-400"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <p className="mt-1 break-words text-sm text-white">
                          {contact.value}
                        </p>
                      )}

                    </div>

                  </div>
                ))}

              </div>

            </section>

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.military}</h2>

              <span className="rounded-full bg-amber-400/10 px-3 py-1 text-sm font-semibold text-amber-400">
                2010 – 2011
              </span>

              <h3 className="mt-4 font-bold text-white">
                {t.militaryPosition}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {t.militaryCompleted}
              </p>

              <p className="mt-2 text-sm text-slate-300">
                {t.militaryStatus}
              </p>

            </section>

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.hobbies}</h2>

              <ul className="space-y-4">

                {t.hobbyItems.map((hobby) => (
                  <li
                    key={hobby}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >

                    <span className="mt-1 shrink-0 text-amber-400">
                      ◆
                    </span>

                    <span>{hobby}</span>

                  </li>
                ))}

              </ul>

            </section>

          </aside>

          {/* Main content */}

          <div className="min-w-0 space-y-8">

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.about}</h2>

              <p className="text-base leading-8 text-slate-300">
                {t.description}
              </p>

              <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">

                <h3 className="mb-3 font-bold text-amber-400">
                  {t.objective}
                </h3>

                <p className="text-sm leading-7 text-slate-300">
                  {t.objectiveText}
                </p>

              </div>

            </section>

            {/* Education */}

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.education}</h2>

              <div className="space-y-8 border-l border-slate-700 pl-6">

                <div className="relative">

                  <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-amber-400" />

                  <span className="text-sm font-bold text-amber-400">
                    2006 – 2010
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {t.university}
                  </h3>

                  <p className="mt-3 leading-relaxed text-slate-300">
                    {t.faculty}
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {t.speciality}
                  </p>

                  <p className="mt-3 text-sm font-semibold text-amber-300">
                    {t.degree}
                  </p>

                </div>

                <div className="relative">

                  <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-amber-400" />

                  <span className="text-sm font-bold text-amber-400">
                    {t.training}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    AlievsSpace Academy
                  </h3>

                  <p className="mt-3 text-slate-300">
                    {t.course}
                  </p>

                  <p className="mt-2 text-sm text-emerald-400">
                    ✓ {t.completed}
                  </p>

                </div>

              </div>

            </section>

            {/* Technical skills */}

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.skills}</h2>

              <div className="grid gap-4 sm:grid-cols-2">

                {skillGroups.map((group) => (
                  <div
                    key={group.title}
                    className="cv-skill-card rounded-xl border border-slate-700/70 bg-slate-950/60 p-5 transition hover:border-amber-400/40"
                  >

                    <div className="mb-4 flex items-center gap-3">

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-xl text-amber-400">
                        {group.icon}
                      </span>

                      <h3 className="text-sm font-bold leading-relaxed text-white">
                        {group.title}
                      </h3>

                    </div>

                    <div className="flex flex-wrap gap-2">

                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}

                    </div>

                  </div>
                ))}

              </div>

            </section>

            {/* Portfolio */}

            <section className={sectionClass}>

              <h2 className={headingClass}>{t.projects}</h2>

              <div className="cv-skill-card rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 to-slate-950 p-6">

                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  ★ {t.mainProject}
                </span>

                <h3 className="mt-4 text-3xl font-black tracking-wider text-white">
                  CLARIMENS
                </h3>

                <p className="mt-2 font-medium text-amber-300">
                  Knowledge Made Clear.
                </p>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {t.projectDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  {projectStack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-xs text-amber-200"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

                <div className="no-print mt-6 flex flex-wrap gap-3">

                  <a
                    href="https://clarimens.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
                  >
                    {t.live} ↗
                  </a>

                  <a
                    href="https://github.com/nasirovruslan/clarimens"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {t.repository} ↗
                  </a>

                </div>

              </div>

              <div className="mt-6 grid gap-4">

                {projects.map((project) => (
                  <article
                    key={project.name}
                    className="cv-skill-card rounded-xl border border-slate-700 bg-slate-950/60 p-5 transition hover:border-amber-400/40"
                  >

                    <h3 className="text-lg font-bold text-white">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                      {project.stack.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                        >
                          {technology}
                        </span>
                      ))}

                    </div>

                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print mt-5 inline-block text-sm font-semibold text-amber-400 transition hover:text-amber-200"
                    >
                      GitHub — {t.repository} ↗
                    </a>

                  </article>
                ))}

              </div>

            </section>

          </div>

        </div>

        <footer className="mt-12 border-t border-slate-800 py-8 text-center">

          <p className="text-sm text-slate-400">
            © 2026 Ruslan Nasirov. {t.footer}
          </p>

          <p className="mt-2 text-xs tracking-widest text-amber-400">
            CLARIMENS — Knowledge Made Clear.
          </p>

        </footer>

      </div>

    </main>
  )
}

export default Creator