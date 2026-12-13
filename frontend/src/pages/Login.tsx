import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  LogIn,
} from 'lucide-react'

import { useLoginMutation } from '../services/api'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../app/authSlice'
import type { AppDispatch } from '../app/store'

const loginTranslations = {
  az: {
    welcome: 'Bilik dünyasına xoş gəldin!',

    description:
      'Yeni biliklər kəşf et, suallar ver, təcrübələrini paylaş və öyrənməyə davam et.',

    features: [
      'Sadə və anlaşılan bilik məqalələri',
      'Mövzular üzrə bilik testləri',
      'Sual-cavab və müzakirələr',
      'Daim inkişaf edən bilik icması',
    ],

    title: 'Hesabına daxil ol',

    subtitle:
      'CLARIMENS hesabına daxil olmaq üçün email və şifrəni yaz.',

    email: 'Email ünvanı',
    password: 'Şifrə',
    passwordPlaceholder: 'Şifrənizi daxil edin',
    showPassword: 'Şifrəni göstər',
    hidePassword: 'Şifrəni gizlət',
    login: 'Daxil ol',
    loggingIn: 'Giriş edilir...',
    noAccount: 'Hesabın yoxdur?',
    register: 'Qeydiyyatdan keç',

    requiredFields: 'Email və şifrəni daxil edin.',

    invalidEmail: 'Düzgün email ünvanı daxil edin.',

    invalidCredentials: 'Email və ya şifrə yanlışdır.',

    loginError: 'Giriş zamanı xəta baş verdi.',

    serverError:
      'Serverlə əlaqə qurulmadı. Yenidən cəhd edin.',

    success: 'Hesabınıza uğurla daxil oldunuz!',
    role: 'Rol',
    admin: 'Administrator',
    user: 'İstifadəçi',
  },

  en: {
    welcome: 'Welcome to the world of knowledge!',

    description:
      'Discover new knowledge, ask questions, share your experiences and keep learning.',

    features: [
      'Simple and understandable knowledge articles',
      'Knowledge quizzes on various topics',
      'Questions, answers and discussions',
      'A constantly growing knowledge community',
    ],

    title: 'Log in to your account',

    subtitle:
      'Enter your email and password to access your CLARIMENS account.',

    email: 'Email address',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    login: 'Log in',
    loggingIn: 'Logging in...',
    noAccount: "Don't have an account?",
    register: 'Sign up',

    requiredFields: 'Enter your email and password.',

    invalidEmail: 'Enter a valid email address.',

    invalidCredentials: 'Incorrect email or password.',

    loginError: 'An error occurred while logging in.',

    serverError:
      'Unable to connect to the server. Please try again.',

    success: 'You have successfully logged in!',
    role: 'Role',
    admin: 'Administrator',
    user: 'User',
  },

  ru: {
    welcome: 'Добро пожаловать в мир знаний!',

    description:
      'Открывайте новые знания, задавайте вопросы, делитесь опытом и продолжайте учиться.',

    features: [
      'Простые и понятные познавательные статьи',
      'Тесты знаний по различным темам',
      'Вопросы, ответы и обсуждения',
      'Постоянно развивающееся сообщество знаний',
    ],

    title: 'Войдите в свой аккаунт',

    subtitle:
      'Введите электронную почту и пароль для входа в аккаунт CLARIMENS.',

    email: 'Электронная почта',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    showPassword: 'Показать пароль',
    hidePassword: 'Скрыть пароль',
    login: 'Войти',
    loggingIn: 'Выполняется вход...',
    noAccount: 'Нет аккаунта?',
    register: 'Зарегистрироваться',

    requiredFields: 'Введите электронную почту и пароль.',

    invalidEmail: 'Введите корректный адрес электронной почты.',

    invalidCredentials: 'Неверная электронная почта или пароль.',

    loginError: 'Произошла ошибка при входе.',

    serverError:
      'Не удалось подключиться к серверу. Попробуйте снова.',

    success: 'Вы успешно вошли в аккаунт!',
    role: 'Роль',
    admin: 'Администратор',
    user: 'Пользователь',
  },
}

type LoginError =
  | ''
  | 'requiredFields'
  | 'invalidEmail'
  | 'invalidCredentials'
  | 'loginError'
  | 'serverError'

const Login = () => {
  const { i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const text = loginTranslations[language]

  const dispatch = useDispatch<AppDispatch>()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [errorMessage, setErrorMessage] =
    useState<LoginError>('')

  const [successMessage, setSuccessMessage] =
    useState(false)

  const [successRole, setSuccessRole] =
    useState('')

  const [login, { isLoading }] = useLoginMutation()

  // ==========================================
  // LOGIN — HESABA GİRİŞ
  // ==========================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    if (isLoading) return

    setErrorMessage('')
    setSuccessMessage(false)
    setSuccessRole('')

    const cleanEmail = email.trim().toLowerCase()

    // Boş xanaların yoxlanılması

    if (!cleanEmail || !password) {
      setErrorMessage('requiredFields')
      return
    }

    // Email ünvanının yoxlanılması

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (
      !emailRegex.test(cleanEmail) ||
      cleanEmail.length > 255
    ) {
      setErrorMessage('invalidEmail')
      return
    }

    // Şifrənin yoxlanılması

    if (
      password.length < 8 ||
      new TextEncoder().encode(password).length > 72
    ) {
      setErrorMessage('invalidCredentials')
      return
    }

    // Backend-ə giriş sorğusunun göndərilməsi

    try {
      const response = await login({
        email: cleanEmail,
        password,
      }).unwrap()

      dispatch(
        setCredentials({
          user: response.user,
          token: response.token,
        })
      )

      setSuccessMessage(true)
      setSuccessRole(response.user.role)

      setPassword('')
      setShowPassword(false)

    } catch (error: unknown) {

      if (
        typeof error === 'object' &&
        error !== null &&
        'status' in error
      ) {

        const status = error.status

        if (
          status === 400 ||
          status === 401
        ) {
          setErrorMessage('invalidCredentials')

        } else if (
          status === 'FETCH_ERROR' ||
          status === 'TIMEOUT_ERROR'
        ) {
          setErrorMessage('serverError')

        } else {
          setErrorMessage('loginError')
        }

      } else {
        setErrorMessage('serverError')
      }
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100'

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-100 px-4 py-12 sm:py-16">

      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">

        {/* SOL TƏRƏF — BREND VƏ MƏLUMAT */}

        <section className="relative hidden flex-col justify-between overflow-hidden bg-emerald-950 p-12 text-white lg:flex">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10" />

          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-400/10" />

          <div className="relative">

            <div className="mb-8 flex items-center gap-3">

              <div className="rounded-2xl bg-emerald-400/20 p-3">

                <BookOpen size={28} />

              </div>

              <span
                translate="no"
                className="text-2xl font-bold tracking-wider"
              >
                CLARIMENS
              </span>

            </div>

            <p
              translate="no"
              className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-300"
            >
              Knowledge Made Clear
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight">
              {text.welcome}
            </h1>

            <p className="leading-relaxed text-emerald-100/80">
              {text.description}
            </p>

            <div className="mt-10 space-y-5">

              {text.features.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-emerald-400"
                  />

                  <span className="text-sm text-emerald-50">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

          <p
            translate="no"
            className="relative mt-12 text-sm text-emerald-200/60"
          >
            © {new Date().getFullYear()} CLARIMENS
          </p>

        </section>

        {/* SAĞ TƏRƏF — GİRİŞ FORMASI */}

        <section className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">

          <div className="mb-8">

            <div className="mb-4 inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-700">

              <LogIn size={28} />

            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              {text.title}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {text.subtitle}
            </p>

          </div>

          {/* XƏTA BİLDİRİŞİ */}

          {errorMessage && (

            <div
              role="alert"
              className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >

              <AlertCircle
                size={20}
                className="shrink-0"
              />

              <span>
                {text[errorMessage]}
              </span>

            </div>

          )}

          {/* UĞURLU GİRİŞ BİLDİRİŞİ */}

          {successMessage && (

            <div
              role="status"
              className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700"
            >

              <CheckCircle2
                size={20}
                className="shrink-0"
              />

              <span>

                {text.success}

                {successRole && (
                  <>
                    {' '}
                    {text.role}:{' '}
                    {successRole === 'admin'
                      ? text.admin
                      : successRole === 'user'
                        ? text.user
                        : successRole}
                  </>
                )}

              </span>

            </div>

          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >

            {/* EMAIL */}

            <div>

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {text.email}
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="username"
                  maxLength={255}
                  required
                  disabled={isLoading}
                  className={inputClass}
                />

              </div>

            </div>

            {/* ŞİFRƏ */}

            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {text.password}
              </label>

              <div className="relative">

                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={text.passwordPlaceholder}
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="current-password"
                  required
                  disabled={isLoading}
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? text.hidePassword
                      : text.showPassword
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-4 text-slate-400 hover:text-emerald-600"
                >

                  {showPassword ? (

                    <EyeOff size={19} />

                  ) : (

                    <Eye size={19} />

                  )}

                </button>

              </div>

            </div>

            {/* GİRİŞ DÜYMƏSİ */}

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {isLoading ? (

                <>

                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />

                  {text.loggingIn}

                </>

              ) : (

                <>

                  {text.login}

                  <ArrowRight size={20} />

                </>

              )}

            </button>

          </form>

          {/* QEYDİYYAT SƏHİFƏSİNƏ KEÇİD */}

          <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">

            {text.noAccount}{' '}

            <Link
              to="/register"
              className="font-semibold text-emerald-700 hover:underline"
            >
              {text.register}
            </Link>

          </div>

        </section>

      </div>

    </main>
  )
}

export default Login