
import { useState } from 'react'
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

const Register = () => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const [register, { isLoading }] = useRegisterMutation()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setErrorMessage('')
    setSuccessMessage('')

    const cleanFirstName = firstName.trim()
    const cleanLastName = lastName.trim()
    const fullName = `${cleanFirstName} ${cleanLastName}`

    // Boş xanaların yoxlanılması

    if (
      !cleanFirstName ||
      !cleanLastName ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setErrorMessage('Bütün xanaları doldurun.')
      return
    }

    // Adın yoxlanılması

    if (cleanFirstName.length < 2 || cleanFirstName.length > 49) {
      setErrorMessage('Ad 2-49 simvol arasında olmalıdır.')
      return
    }

    // Soyadın yoxlanılması

    if (cleanLastName.length < 2 || cleanLastName.length > 50) {
      setErrorMessage('Soyad 2-50 simvol arasında olmalıdır.')
      return
    }

    // Email ünvanının yoxlanılması

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email.trim()) || email.trim().length > 255) {
      setErrorMessage('Düzgün email ünvanı daxil edin.')
      return
    }

    // Şifrənin yoxlanılması

    if (
      password.length < 8 ||
      new TextEncoder().encode(password).length > 72
    ) {
      setErrorMessage(
        'Şifrə ən azı 8 simvol və maksimum 72 bayt olmalıdır.'
      )
      return
    }

    // Şifrələrin uyğunluğunun yoxlanılması

    if (password !== confirmPassword) {
      setErrorMessage('Şifrələr bir-birinə uyğun deyil.')
      return
    }

    // Backend-ə qeydiyyat sorğusunun göndərilməsi

    try {
      const response = await register({
        name: fullName,
        email: email.trim().toLowerCase(),
        password,
      }).unwrap()

      setSuccessMessage(response.message)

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
        'data' in error
      ) {
        const data = error.data as { message?: string } | undefined

        setErrorMessage(
          data?.message || 'Qeydiyyat zamanı xəta baş verdi.'
        )
      } else {
        setErrorMessage(
          'Serverlə əlaqə qurulmadı. Yenidən cəhd edin.'
        )
      }
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100'

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-100 px-4 py-12 sm:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">

        {/* Sol tərəf — Brend və məlumat */}

        <section className="relative hidden flex-col justify-between overflow-hidden bg-emerald-950 p-12 text-white lg:flex">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10" />

          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-400/10" />

          <div className="relative">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-400/20 p-3">
                <BookOpen size={28} />
              </div>

              <span className="text-2xl font-bold tracking-wider">
                CLARIMENS
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-300">
              Knowledge Made Clear
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight">
              Bilik dünyasına ilk addımını at.
            </h1>

            <p className="leading-relaxed text-emerald-100/80">
              Mürəkkəb anlayışları sadə dildə öyrən,
              suallar ver, biliklərini paylaş və
              öyrənən insanların bir hissəsi ol.
            </p>

            <div className="mt-10 space-y-5">
              {[
                'Sadə və anlaşılan bilik məqalələri',
                'Mövzular üzrə bilik testləri',
                'Sual-cavab və müzakirələr',
                'Daim inkişaf edən bilik icması',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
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

          <p className="relative mt-12 text-sm text-emerald-200/60">
            © 2026 CLARIMENS
          </p>
        </section>

        {/* Sağ tərəf — Qeydiyyat formu */}

        <section className="p-6 sm:p-10 lg:p-12">

          <div className="mb-8">
            <div className="mb-4 inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-700">
              <UserRound size={28} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              Hesab yarat
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              CLARIMENS bilik icmasına qoşulmaq üçün
              məlumatlarını daxil et.
            </p>
          </div>

          {/* Xəta mesajı */}

          {errorMessage && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={20} className="shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Uğurlu qeydiyyat mesajı */}

          {successMessage && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 size={20} />
             <span className="font-bold text-[#39FF14]">
  {successMessage}
</span>
              </div>

              <Link
                to="/login"
                className="mt-3 inline-flex font-semibold underline"
              >
                Giriş səhifəsinə keç
              </Link>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >

            {/* Ad və soyad — ayrı xanalar */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* Ad */}

              <div>
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Ad
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <input
                    id="firstName"
                    type="text"
                    placeholder="Adınızı yazın"
                    value={firstName}
                    onChange={(event) =>
                      setFirstName(event.target.value)
                    }
                    autoComplete="given-name"
                    maxLength={49}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Soyad */}

              <div>
                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Soyad
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <input
                    id="lastName"
                    type="text"
                    placeholder="Soyadınızı yazın"
                    value={lastName}
                    onChange={(event) =>
                      setLastName(event.target.value)
                    }
                    autoComplete="family-name"
                    maxLength={50}
                    required
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email ünvanı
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
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  maxLength={255}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Şifrə */}

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Şifrə
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimum 8 simvol"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  aria-label={showPassword ? 'Şifrəni gizlət' : 'Şifrəni göstər'}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-slate-400 hover:text-emerald-600"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Şifrənin təkrarı */}

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Şifrəni təkrar yaz
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Şifrənizi təkrar daxil edin"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  required
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword ? 'Şifrəni gizlət' : 'Şifrəni göstər'
                  }
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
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

            {/* Qeydiyyat düyməsi */}

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <LoaderCircle size={20} className="animate-spin" />
                  Qeydiyyat aparılır...
                </>
              ) : (
                <>
                  Qeydiyyatdan keç
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
            Artıq hesabın var?{' '}
            <Link
              to="/login"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Daxil ol
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Register
