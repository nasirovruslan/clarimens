import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'

import { useRegisterMutation } from '../services/api'

const registerTranslations = {
  az: {
    welcome: 'Bilik dünyasına ilk addımını at.',

    description:
      'Mürəkkəb anlayışları sadə dildə öyrən, suallar ver, biliklərini paylaş və öyrənən insanların bir hissəsi ol.',

    features: [
      'Sadə və anlaşılan bilik məqalələri',
      'Mövzular üzrə bilik testləri',
      'Sual-cavab və müzakirələr',
      'Daim inkişaf edən bilik icması',
    ],

    title: 'Hesab yarat',

    subtitle:
      'CLARIMENS bilik icmasına qoşulmaq üçün məlumatlarını daxil et.',

    firstName: 'Ad',
    lastName: 'Soyad',
    firstNamePlaceholder: 'Adınızı yazın',
    lastNamePlaceholder: 'Soyadınızı yazın',
    email: 'Email ünvanı',
    password: 'Şifrə',
    passwordPlaceholder: 'Minimum 8 simvol',
    confirmPassword: 'Şifrəni təkrar yaz',
    confirmPasswordPlaceholder: 'Şifrənizi təkrar daxil edin',
    showPassword: 'Şifrəni göstər',
    hidePassword: 'Şifrəni gizlət',
    register: 'Qeydiyyatdan keç',
    registering: 'Qeydiyyat aparılır...',
    haveAccount: 'Artıq hesabın var?',
    login: 'Daxil ol',
    goToLogin: 'Giriş səhifəsinə keç',

    requiredFields: 'Bütün xanaları doldurun.',

    invalidFirstName:
      'Ad 2-49 simvol arasında olmalıdır.',

    invalidLastName:
      'Soyad 2-50 simvol arasında olmalıdır.',

    invalidEmail:
      'Düzgün email ünvanı daxil edin.',

    invalidPassword:
      'Şifrə ən azı 8 simvol və maksimum 72 bayt olmalıdır.',

    passwordMismatch:
      'Şifrələr bir-birinə uyğun deyil.',

    emailExists:
      'Bu email ünvanı artıq qeydiyyatdan keçib.',

    registerError:
      'Qeydiyyat zamanı xəta baş verdi.',

    serverError:
      'Serverlə əlaqə qurulmadı. Yenidən cəhd edin.',

    success: 'Qeydiyyat uğurla tamamlandı!',
  },

  en: {
    welcome: 'Take your first step into the world of knowledge.',

    description:
      'Learn complex concepts in simple language, ask questions, share your knowledge and become part of a learning community.',

    features: [
      'Simple and understandable knowledge articles',
      'Knowledge quizzes on various topics',
      'Questions, answers and discussions',
      'A constantly growing knowledge community',
    ],

    title: 'Create an account',

    subtitle:
      'Enter your details to join the CLARIMENS knowledge community.',

    firstName: 'First name',
    lastName: 'Last name',
    firstNamePlaceholder: 'Enter your first name',
    lastNamePlaceholder: 'Enter your last name',
    email: 'Email address',
    password: 'Password',
    passwordPlaceholder: 'Minimum 8 characters',
    confirmPassword: 'Confirm password',
    confirmPasswordPlaceholder: 'Enter your password again',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    register: 'Sign up',
    registering: 'Creating your account...',
    haveAccount: 'Already have an account?',
    login: 'Log in',
    goToLogin: 'Go to the login page',

    requiredFields: 'Please fill in all fields.',

    invalidFirstName:
      'First name must contain 2-49 characters.',

    invalidLastName:
      'Last name must contain 2-50 characters.',

    invalidEmail:
      'Enter a valid email address.',

    invalidPassword:
      'Password must contain at least 8 characters and no more than 72 bytes.',

    passwordMismatch:
      'Passwords do not match.',

    emailExists:
      'This email address is already registered.',

    registerError:
      'An error occurred during registration.',

    serverError:
      'Unable to connect to the server. Please try again.',

    success: 'Registration completed successfully!',
  },

  ru: {
    welcome: 'Сделайте первый шаг в мир знаний.',

    description:
      'Изучайте сложные понятия простым языком, задавайте вопросы, делитесь знаниями и станьте частью обучающегося сообщества.',

    features: [
      'Простые и понятные познавательные статьи',
      'Тесты знаний по различным темам',
      'Вопросы, ответы и обсуждения',
      'Постоянно развивающееся сообщество знаний',
    ],

    title: 'Создать аккаунт',

    subtitle:
      'Введите свои данные, чтобы присоединиться к сообществу CLARIMENS.',

    firstName: 'Имя',
    lastName: 'Фамилия',
    firstNamePlaceholder: 'Введите имя',
    lastNamePlaceholder: 'Введите фамилию',
    email: 'Электронная почта',
    password: 'Пароль',
    passwordPlaceholder: 'Минимум 8 символов',
    confirmPassword: 'Подтвердите пароль',
    confirmPasswordPlaceholder: 'Введите пароль повторно',
    showPassword: 'Показать пароль',
    hidePassword: 'Скрыть пароль',
    register: 'Зарегистрироваться',
    registering: 'Создание аккаунта...',
    haveAccount: 'Уже есть аккаунт?',
    login: 'Войти',
    goToLogin: 'Перейти на страницу входа',

    requiredFields: 'Заполните все поля.',

    invalidFirstName:
      'Имя должно содержать от 2 до 49 символов.',

    invalidLastName:
      'Фамилия должна содержать от 2 до 50 символов.',

    invalidEmail:
      'Введите корректный адрес электронной почты.',

    invalidPassword:
      'Пароль должен содержать не менее 8 символов и не более 72 байт.',

    passwordMismatch:
      'Пароли не совпадают.',

    emailExists:
      'Этот адрес электронной почты уже зарегистрирован.',

    registerError:
      'Произошла ошибка при регистрации.',

    serverError:
      'Не удалось подключиться к серверу. Попробуйте снова.',

    success: 'Регистрация успешно завершена!',
  },
}

type RegisterError =
  | ''
  | 'requiredFields'
  | 'invalidFirstName'
  | 'invalidLastName'
  | 'invalidEmail'
  | 'invalidPassword'
  | 'passwordMismatch'
  | 'emailExists'
  | 'registerError'
  | 'serverError'

const Register = () => {
  const { i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const text = registerTranslations[language]

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [errorMessage, setErrorMessage] =
    useState<RegisterError>('')

  const [successMessage, setSuccessMessage] =
    useState(false)

  const [register, { isLoading }] = useRegisterMutation()

  // QEYDİYYAT ƏMƏLİYYATI

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    if (isLoading) return

    setErrorMessage('')
    setSuccessMessage(false)

    const cleanFirstName = firstName.trim()
    const cleanLastName = lastName.trim()
    const cleanEmail = email.trim().toLowerCase()

    const fullName = `${cleanFirstName} ${cleanLastName}`

    // Boş xanaların yoxlanılması

    if (
      !cleanFirstName ||
      !cleanLastName ||
      !cleanEmail ||
      !password ||
      !confirmPassword
    ) {
      setErrorMessage('requiredFields')
      return
    }

    // Adın yoxlanılması

    if (
      cleanFirstName.length < 2 ||
      cleanFirstName.length > 49
    ) {
      setErrorMessage('invalidFirstName')
      return
    }

    // Soyadın yoxlanılması

    if (
      cleanLastName.length < 2 ||
      cleanLastName.length > 50
    ) {
      setErrorMessage('invalidLastName')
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
      setErrorMessage('invalidPassword')
      return
    }

    // Şifrələrin uyğunluğunun yoxlanılması

    if (password !== confirmPassword) {
      setErrorMessage('passwordMismatch')
      return
    }

    // Backend-ə qeydiyyat sorğusunun göndərilməsi

    try {
      await register({
        name: fullName,
        email: cleanEmail,
        password,
      }).unwrap()

      setSuccessMessage(true)

      setFirstName('')
      setLastName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setShowPassword(false)
      setShowConfirmPassword(false)

    } catch (error: unknown) {

      if (
        typeof error === 'object' &&
        error !== null &&
        'status' in error
      ) {

        const status = error.status

        if (status === 409) {
          setErrorMessage('emailExists')

        } else if (
          status === 'FETCH_ERROR' ||
          status === 'TIMEOUT_ERROR'
        ) {
          setErrorMessage('serverError')

        } else {
          setErrorMessage('registerError')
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

        {/* SAĞ TƏRƏF — QEYDİYYAT FORMASI */}

        <section className="p-6 sm:p-10 lg:p-12">

          <div className="mb-8">

            <div className="mb-4 inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-700">

              <UserRound size={28} />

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

          {/* UĞURLU QEYDİYYAT BİLDİRİŞİ */}

          {successMessage && (

            <div
              role="status"
              className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >

              <div className="flex items-center gap-3">

                <CheckCircle2
                  size={20}
                  className="shrink-0"
                />

                <span className="font-bold text-emerald-700">
                  {text.success}
                </span>

              </div>

              <Link
                to="/login"
                className="mt-3 inline-flex font-semibold underline"
              >
                {text.goToLogin}
              </Link>

            </div>

          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >

            {/* AD VƏ SOYAD */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* AD */}

              <div>

                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  {text.firstName}
                </label>

                <div className="relative">

                  <UserRound
                    size={19}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <input
                    id="firstName"
                    type="text"
                    placeholder={text.firstNamePlaceholder}
                    value={firstName}
                    onChange={(event) =>
                      setFirstName(event.target.value)
                    }
                    autoComplete="given-name"
                    maxLength={49}
                    required
                    disabled={isLoading}
                    className={inputClass}
                  />

                </div>

              </div>

              {/* SOYAD */}

              <div>

                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  {text.lastName}
                </label>

                <div className="relative">

                  <UserRound
                    size={19}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <input
                    id="lastName"
                    type="text"
                    placeholder={text.lastNamePlaceholder}
                    value={lastName}
                    onChange={(event) =>
                      setLastName(event.target.value)
                    }
                    autoComplete="family-name"
                    maxLength={50}
                    required
                    disabled={isLoading}
                    className={inputClass}
                  />

                </div>

              </div>

            </div>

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
                  autoComplete="email"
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
                  autoComplete="new-password"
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

            {/* ŞİFRƏNİN TƏKRARI */}

            <div>

              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {text.confirmPassword}
              </label>

              <div className="relative">

                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  type={
                    showConfirmPassword ? 'text' : 'password'
                  }
                  placeholder={text.confirmPasswordPlaceholder}
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  required
                  disabled={isLoading}
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? text.hidePassword
                      : text.showPassword
                  }
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-4 top-4 text-slate-400 hover:text-emerald-600"
                >

                  {showConfirmPassword ? (

                    <EyeOff size={19} />

                  ) : (

                    <Eye size={19} />

                  )}

                </button>

              </div>

            </div>

            {/* QEYDİYYAT DÜYMƏSİ */}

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

                  {text.registering}

                </>

              ) : (

                <>

                  {text.register}

                  <ArrowRight size={20} />

                </>

              )}

            </button>

          </form>

          {/* GİRİŞ SƏHİFƏSİNƏ KEÇİD */}

          <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">

            {text.haveAccount}{' '}

            <Link
              to="/login"
              className="font-semibold text-emerald-700 hover:underline"
            >
              {text.login}
            </Link>

          </div>

        </section>

      </div>

    </main>
  )
}

export default Register