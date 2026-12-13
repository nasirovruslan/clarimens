import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FormEvent } from 'react'
import { useSelector } from 'react-redux'

import {
  useSearchParams,
  Link,
  useNavigate,
} from 'react-router-dom'

import {
  MessageCircle,
  MessagesSquare,
  Search,
  Layers,
  UserRound,
  CalendarDays,
  ArrowRight,
  Loader2,
  AlertCircle,
  PlusCircle,
  X,
  CheckCircle,
} from 'lucide-react'

import type { RootState } from '../app/store'

import {
  useGetQuestionsQuery,
  useGetCategoriesQuery,
  useCreateQuestionMutation,
} from '../services/api'

function Community() {
  const { t, i18n } = useTranslation()

  const dateLocale =
    i18n.language === 'en'
      ? 'en-GB'
      : i18n.language === 'ru'
        ? 'ru-RU'
        : 'az-AZ'

  const cancelLabel =
    i18n.language === 'en'
      ? 'Cancel'
      : i18n.language === 'ru'
        ? 'Отмена'
        : 'Ləğv et'

  const retryLabel =
    i18n.language === 'en'
      ? 'Try again'
      : i18n.language === 'ru'
        ? 'Повторить попытку'
        : 'Yenidən cəhd et'

  const navigate = useNavigate()

  const [searchParams, setSearchParams] = useSearchParams()

  const { isAuthenticated, isInitializing } = useSelector(
    (state: RootState) => state.auth
  )

  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const [
    createQuestion,
    { isLoading: isCreating },
  ] = useCreateQuestionMutation()

  const search = searchParams.get('q') ?? ''

  const selectedCategory =
    searchParams.get('category') ?? 'all'

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetQuestionsQuery()

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery()

  const questions = data?.questions ?? []
  const categories = categoriesData?.categories ?? []

  function setSearch(value: string) {
    const params = new URLSearchParams(searchParams)

    if (value) {
      params.set('q', value)
    } else {
      params.delete('q')
    }

    setSearchParams(params, { replace: true })
  }

  function setCategory(value: string) {
    const params = new URLSearchParams(searchParams)

    if (value === 'all') {
      params.delete('category')
    } else {
      params.set('category', value)
    }

    setSearchParams(params, { replace: true })
  }

  function clearFilters() {
    const params = new URLSearchParams(searchParams)

    params.delete('q')
    params.delete('category')

    setSearchParams(params, { replace: true })
  }

  function openQuestionForm() {
    if (isInitializing) return

    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    setFormError('')
    setSuccessMessage('')
    setShowForm(true)
  }

  function closeQuestionForm() {
    if (isCreating) return

    setShowForm(false)
    setTitle('')
    setContent('')
    setCategoryId('')
    setFormError('')
  }

  async function handleCreateQuestion(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    setFormError('')
    setSuccessMessage('')

    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    if (
      !title.trim() ||
      !content.trim() ||
      !categoryId
    ) {
      setFormError('community.requiredFields')
      return
    }

    try {
      await createQuestion({
        title: title.trim(),
        content: content.trim(),
        category_id: Number(categoryId),
      }).unwrap()

      setTitle('')
      setContent('')
      setCategoryId('')
      setShowForm(false)

      clearFilters()

      setSuccessMessage('community.questionCreated')
    } catch {
      setFormError('community.createError')
    }
  }

  const normalizedSearch =
    search.trim().toLocaleLowerCase('az')

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch =
      question.title
        .toLocaleLowerCase('az')
        .includes(normalizedSearch) ||
      question.content
        .toLocaleLowerCase('az')
        .includes(normalizedSearch)

    const matchesCategory =
      selectedCategory === 'all' ||
      String(question.category_id) === selectedCategory

    return matchesSearch && matchesCategory
  })

  const totalAnswers = questions.reduce(
    (total, question) =>
      total + Number(question.answers_count),
    0
  )

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* KNOWHUB — HEADER */}

      <section className="border-b border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-lime-950/40">

        <div className="mx-auto max-w-7xl px-6 py-16">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-medium text-lime-400">

            <MessagesSquare size={18} />

            <span translate="no">CLARIMENS</span>

            {t('community.badge')}

          </div>

          <h1
            translate="no"
            className="text-5xl font-bold tracking-tight text-lime-400 md:text-6xl"
          >
            KNOWHUB
          </h1>

          <p className="mt-5 text-xl font-medium text-white">
            {t('community.subtitle')}
          </p>

          <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
            {t('community.description')}
          </p>

          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">

              <MessageCircle className="mb-3 text-lime-400" />

              <p className="text-3xl font-bold">
                {questions.length}
              </p>

              <p className="mt-1 text-sm text-slate-400">
                {t('community.questions')}
              </p>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">

              <MessagesSquare className="mb-3 text-sky-400" />

              <p className="text-3xl font-bold">
                {totalAnswers}
              </p>

              <p className="mt-1 text-sm text-slate-400">
                {t('community.answers')}
              </p>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">

              <Layers className="mb-3 text-violet-400" />

              <p className="text-3xl font-bold">
                {categories.length}
              </p>

              <p className="mt-1 text-sm text-slate-400">
                {t('community.categories')}
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* SUALLAR VƏ FİLTRLƏR */}

      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>

            <h2 className="text-3xl font-bold">
              {t('community.communityQuestions')}
            </h2>

            <p className="mt-2 text-slate-400">
              {t('community.discover')}
            </p>

          </div>

          <button
            type="button"
            onClick={openQuestionForm}
            disabled={isInitializing}
            className="flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
          >

            <PlusCircle size={20} />

            {t('community.newQuestion')}

          </button>

        </div>

        {/* UĞURLU ƏMƏLİYYAT BİLDİRİŞİ */}

        {successMessage && (

          <div
            role="status"
            className="mb-6 flex items-center gap-3 rounded-xl border border-lime-400/30 bg-lime-400/10 p-4 text-lime-400"
          >

            <CheckCircle size={22} />

            <span className="flex-1">
              {t(successMessage)}
            </span>

            <button
              type="button"
              aria-label={t('community.closeNotification')}
              onClick={() => setSuccessMessage('')}
            >

              <X size={20} />

            </button>

          </div>

        )}

        {/* YENİ SUAL FORMASI */}

        {showForm && isAuthenticated && (

          <form
            onSubmit={handleCreateQuestion}
            className="mb-8 rounded-2xl border border-lime-400/30 bg-slate-900 p-6 md:p-8"
          >

            <div className="mb-6 flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-lime-400">
                  {t('community.createQuestion')}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  {t('community.formDescription')}
                </p>

              </div>

              <button
                type="button"
                aria-label={t('community.closeForm')}
                onClick={closeQuestionForm}
                disabled={isCreating}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >

                <X size={24} />

              </button>

            </div>

            <div className="space-y-5">

              <div>

                <label
                  htmlFor="question-title"
                  className="mb-2 block font-medium"
                >
                  {t('community.title')}
                </label>

                <input
                  id="question-title"
                  type="text"
                  value={title}
                  onChange={(event) =>
                    setTitle(event.target.value)
                  }
                  placeholder={t('community.titlePlaceholder')}
                  required
                  maxLength={200}
                  disabled={isCreating}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-lime-400"
                />

                <p className="mt-2 text-right text-xs text-slate-500">
                  {title.length} / 200
                </p>

              </div>

              <div>

                <label
                  htmlFor="question-category"
                  className="mb-2 block font-medium"
                >
                  {t('community.category')}
                </label>

                <select
                  id="question-category"
                  value={categoryId}
                  onChange={(event) =>
                    setCategoryId(event.target.value)
                  }
                  required
                  disabled={isCreating || categoriesLoading}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-lime-400"
                >

                  <option value="">
                    {t('community.selectCategory')}
                  </option>

                  {categories.map((category) => (

                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>

                  ))}

                </select>

              </div>

              <div>

                <label
                  htmlFor="question-content"
                  className="mb-2 block font-medium"
                >
                  {t('community.content')}
                </label>

                <textarea
                  id="question-content"
                  value={content}
                  onChange={(event) =>
                    setContent(event.target.value)
                  }
                  placeholder={t('community.contentPlaceholder')}
                  required
                  rows={6}
                  disabled={isCreating}
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-lime-400"
                />

              </div>

              {formError && (

                <div
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
                >
                  {t(formError)}
                </div>

              )}

              <div className="flex flex-wrap gap-3">

                <button
                  type="submit"
                  disabled={
                    isCreating ||
                    categoriesLoading ||
                    categoriesError
                  }
                  className="flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {isCreating ? (

                    <>

                      <Loader2
                        size={20}
                        className="animate-spin"
                      />

                      {t('community.submitting')}

                    </>

                  ) : (

                    <>

                      <PlusCircle size={20} />

                      {t('community.shareQuestion')}

                    </>

                  )}

                </button>

                <button
                  type="button"
                  onClick={closeQuestionForm}
                  disabled={isCreating}
                  className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-300 hover:bg-slate-800"
                >
                  {cancelLabel}
                </button>

              </div>

            </div>

          </form>

        )}

        {/* AXTARIŞ VƏ KATEQORİYA */}

        <div className="mb-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 md:grid-cols-2">

          <div className="relative">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder={t('community.searchPlaceholder')}
              aria-label={t('community.searchLabel')}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-lime-400"
            />

          </div>

          <select
            value={selectedCategory}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            aria-label={t('community.selectCategory')}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-lime-400"
          >

            <option value="all">
              {t('community.allCategories')}
            </option>

            {categories.map((category) => (

              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>

            ))}

          </select>

        </div>

        {/* LOADING */}

        {(isLoading || categoriesLoading) && (

          <div className="flex flex-col items-center justify-center gap-4 py-24 text-slate-400">

            <Loader2
              size={40}
              className="animate-spin text-lime-400"
            />

            {t('community.loading')}

          </div>

        )}

        {/* ERROR */}

        {(isError || categoriesError) && (

          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center">

            <AlertCircle
              size={36}
              className="mx-auto mb-4 text-red-400"
            />

            <p className="font-semibold text-red-300">
              {t('community.loadError')}
            </p>

            <button
              type="button"
              onClick={() => {
                refetch()
                refetchCategories()
              }}
              className="mt-5 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white"
            >
              {retryLabel}
            </button>

          </div>

        )}

        {/* SUALLARIN SAYI */}

        {!isLoading &&
          !categoriesLoading &&
          !isError &&
          !categoriesError && (

            <>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <p className="text-sm text-slate-400">

                  {t('community.questionCount', {
                    filtered: filteredQuestions.length,
                    total: questions.length,
                  })}

                </p>

                {(search || selectedCategory !== 'all') && (

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm font-semibold text-lime-400 hover:text-lime-300"
                  >
                    {t('community.clearFilters')}
                  </button>

                )}

              </div>

              {/* BOŞ NƏTİCƏ */}

              {filteredQuestions.length === 0 && (

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

                  <MessageCircle
                    size={44}
                    className="mx-auto mb-5 text-slate-500"
                  />

                  <h3 className="text-xl font-semibold">
                    {t('community.noQuestions')}
                  </h3>

                  <p className="mt-3 text-slate-400">
                    {t('community.noResults')}
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 rounded-xl bg-lime-400 px-5 py-3 font-semibold text-slate-950"
                  >
                    {t('community.showAll')}
                  </button>

                </div>

              )}

              {/* SUAL KARTLARI */}

              <div className="grid gap-5">

                {filteredQuestions.map((question) => (

                  <article
                    key={question.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-lime-400/40"
                  >

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                      <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-400">
                        {question.category_name}
                      </span>

                      <span className="flex items-center gap-2 rounded-full bg-sky-400/10 px-3 py-1 text-sm text-sky-400">

                        <MessageCircle size={16} />

                        {t('community.answerCount', {
                          count: Number(question.answers_count),
                        })}

                      </span>

                    </div>

                    <h3 className="break-words text-xl font-bold text-white md:text-2xl">
                      {question.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 break-words leading-relaxed text-slate-400">
                      {question.content}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-800 pt-5 text-sm text-slate-400">

                      <span className="flex items-center gap-2">

                        <UserRound size={16} />

                        {question.author_name ? (
                          <span translate="no">
                            {question.author_name}
                          </span>
                        ) : (
                          t('community.deletedUser')
                        )}

                      </span>

                      <span className="flex items-center gap-2">

                        <CalendarDays size={16} />

                        {new Date(
                          question.created_at
                        ).toLocaleDateString(dateLocale)}

                      </span>

                      <Link
                        to={`/community/${question.id}`}
                        state={{
                          from:
                            '/community' +
                            (searchParams.toString()
                              ? `?${searchParams.toString()}`
                              : ''),
                        }}
                        className="ml-auto flex items-center gap-2 font-semibold text-lime-400 hover:text-lime-300"
                      >

                        {t('community.joinDiscussion')}

                        <ArrowRight size={18} />

                      </Link>

                    </div>

                  </article>

                ))}

              </div>

            </>

          )}

      </section>

    </main>
  )
}

export default Community