import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'

import {
  MessageCircle,
  MessagesSquare,
  Search,
  Layers,
  UserRound,
  CalendarDays,
  ArrowRight,
  Loader2,
  PlusCircle,
  X,
} from 'lucide-react'

import type { RootState } from '../app/store'

import {
  useGetQuestionsQuery,
  useGetCategoriesQuery,
  useCreateQuestionMutation,
} from '../services/api'

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-400'

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50'

const secondaryButton =
  'rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-300 transition hover:bg-slate-800 disabled:opacity-50'

function Community() {
  const { t, i18n } = useTranslation()

  const navigate = useNavigate()

  const [searchParams, setSearchParams] = useSearchParams()

  const dialogRef = useRef<HTMLDialogElement>(null)

  const { isAuthenticated, isInitializing } =
    useSelector((state: RootState) => state.auth)

  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const [createQuestion, { isLoading: isCreating }] =
    useCreateQuestionMutation()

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

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const labels = {
    az: {
      cancel: 'Ləğv et',
      retry: 'Yenidən cəhd et',
      refresh: 'Yenilə',
    },
    en: {
      cancel: 'Cancel',
      retry: 'Try again',
      refresh: 'Refresh',
    },
    ru: {
      cancel: 'Отмена',
      retry: 'Повторить',
      refresh: 'Обновить',
    },
  }[language]

  const dateLocale =
    language === 'en'
      ? 'en-GB'
      : language === 'ru'
        ? 'ru-RU'
        : 'az-AZ'

  const questions = data?.questions ?? []
  const categories = categoriesData?.categories ?? []

  const search = searchParams.get('q') ?? ''

  const selectedCategory =
    searchParams.get('category') ?? 'all'

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (showForm && !dialog.open) {
      dialog.showModal()
    }

    if (!showForm && dialog.open) {
      dialog.close()
    }
  }, [showForm])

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
    setSearchParams({}, { replace: true })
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

  function resetForm() {
    setTitle('')
    setContent('')
    setCategoryId('')
    setFormError('')
    setShowForm(false)
  }

  function closeQuestionForm() {
    if (isCreating) return

    resetForm()
  }

  async function handleCreateQuestion(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (isCreating) return

    setFormError('')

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
      const result = await createQuestion({
        title: title.trim(),
        content: content.trim(),
        category_id: Number(categoryId),
      }).unwrap()

      const response = result as {
        question?: { id?: number }
        id?: number
      }

      const newId = Number(
        response.question?.id ?? response.id
      )

      const previousPage =
        '/community' +
        (searchParams.toString()
          ? `?${searchParams.toString()}`
          : '')

      resetForm()

      if (Number.isSafeInteger(newId) && newId > 0) {
        navigate(`/community/${newId}`, {
          state: {
            from: previousPage,
            created: true,
          },
        })
      } else {
        clearFilters()
        setSuccessMessage('community.questionCreated')
        void refetch()
      }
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

      <section className="border-b border-slate-800 bg-slate-900">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl px-6 py-16"
        >

          <p className="mb-4 font-semibold tracking-widest text-emerald-400">
            {t('community.badge')}
          </p>

          <h1
            translate="no"
            className="text-5xl font-black text-emerald-400 md:text-7xl"
          >
            KNOWHUB
          </h1>

          <h2 className="mt-5 text-2xl font-bold">
            {t('community.subtitle')}
          </h2>

          <p className="mt-4 max-w-3xl leading-relaxed text-slate-400">
            {t('community.description')}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">

            {[
              {
                icon: MessageCircle,
                value: questions.length,
                label: t('community.questions'),
              },
              {
                icon: MessagesSquare,
                value: totalAnswers,
                label: t('community.answers'),
              },
              {
                icon: Layers,
                value: categories.length,
                label: t('community.categories'),
              },
            ].map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.12 }}
                  className="rounded-2xl border border-slate-700 bg-slate-950 p-6"
                >
                  <Icon className="mb-3 text-emerald-400" />

                  <p className="text-3xl font-bold">
                    {item.value}
                  </p>

                  <p className="mt-2 text-slate-400">
                    {item.label}
                  </p>
                </motion.div>
              )
            })}

          </div>

        </motion.div>

      </section>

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
            className={primaryButton}
          >
            <PlusCircle size={21} />
            {t('community.newQuestion')}
          </button>

        </div>

        {successMessage && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400"
          >
            {t(successMessage)}
          </div>
        )}

        <div className="mb-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 md:grid-cols-2">

          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-3.5 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('community.searchPlaceholder')}
              aria-label={t('community.searchLabel')}
              className={`${inputClass} pl-12`}
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(event) => setCategory(event.target.value)}
            className={inputClass}
            aria-label={t('community.selectCategory')}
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

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <p className="text-slate-400">
            {t('community.questionCount', {
              count: filteredQuestions.length,
            })}
          </p>

          <div className="flex gap-3">

            {(search || selectedCategory !== 'all') && (
              <button
                onClick={clearFilters}
                className={secondaryButton}
              >
                {t('community.clearFilters')}
              </button>
            )}

            <button
              onClick={() => refetch()}
              className={secondaryButton}
            >
              {labels.refresh}
            </button>

          </div>

        </div>

        {isLoading ? (
          <div className="flex justify-center gap-3 py-20">

            <Loader2 className="animate-spin text-emerald-400" />

            {t('community.loading')}

          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-10 text-center">

            <p className="mb-5 text-red-400">
              {t('community.loadError')}
            </p>

            <button
              onClick={() => refetch()}
              className={primaryButton}
            >
              {labels.retry}
            </button>

          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

            <MessageCircle
              size={45}
              className="mx-auto mb-4 text-emerald-400"
            />

            <p className="text-lg">
              {questions.length === 0
                ? t('community.noQuestions')
                : t('community.noResults')}
            </p>

            <button
              onClick={
                questions.length === 0
                  ? openQuestionForm
                  : clearFilters
              }
              className={`${primaryButton} mt-5`}
            >
              {questions.length === 0
                ? t('community.newQuestion')
                : t('community.showAll')}
            </button>

          </div>
        ) : (
          <div className="space-y-5">

            {filteredQuestions.map((question, index) => (
              <motion.article
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.06, 0.3) }}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-emerald-500/50"
              >

                <div className="mb-4 flex flex-wrap gap-3">

                  <span className="rounded-lg bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400">
                    {question.category_name}
                  </span>

                  <span className="rounded-lg bg-slate-800 px-3 py-1 text-sm text-slate-300">
                    {t('community.answerCount', {
                      count: Number(question.answers_count),
                    })}
                  </span>

                </div>

                <h3 className="mb-3 break-words text-2xl font-bold">
                  <Link
                    to={`/community/${question.id}`}
                    state={{
                      from:
                        '/community' +
                        (searchParams.toString()
                          ? `?${searchParams.toString()}`
                          : ''),
                    }}
                  >
                    {question.title}
                  </Link>
                </h3>

                <p className="line-clamp-3 whitespace-pre-wrap break-words leading-relaxed text-slate-400">
                  {question.content}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">

                  <div className="flex flex-wrap gap-5 text-sm text-slate-400">

                    <span className="flex items-center gap-2">
                      <UserRound size={17} />

                      {question.author_name ||
                        t('community.deletedUser')}
                    </span>

                    <span className="flex items-center gap-2">

                      <CalendarDays size={17} />

                      {new Date(
                        question.created_at
                      ).toLocaleDateString(dateLocale)}

                    </span>

                  </div>

                  <Link
                    to={`/community/${question.id}`}
                    state={{
                      from:
                        '/community' +
                        (searchParams.toString()
                          ? `?${searchParams.toString()}`
                          : ''),
                    }}
                    className="flex items-center gap-2 font-semibold text-emerald-400"
                  >
                    {t('community.joinDiscussion')}
                    <ArrowRight size={19} />
                  </Link>

                </div>

              </motion.article>
            ))}

          </div>
        )}

      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="new-question-heading"
        onCancel={(event) => {
          event.preventDefault()
          closeQuestionForm()
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[92%] max-w-3xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm md:p-9"
      >

        <form
          onSubmit={handleCreateQuestion}
          noValidate
          className="space-y-5"
        >

          <div className="flex items-start justify-between gap-4 border-b border-slate-700 pb-5">

            <div>
              <h2
                id="new-question-heading"
                className="text-2xl font-bold text-emerald-400"
              >
                {t('community.createQuestion')}
              </h2>

              <p className="mt-2 text-slate-400">
                {t('community.formDescription')}
              </p>
            </div>

            <button
              type="button"
              onClick={closeQuestionForm}
              disabled={isCreating}
              aria-label={t('community.closeForm')}
              className="rounded-lg border border-slate-700 p-2"
            >
              <X size={23} />
            </button>

          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl bg-red-500/10 p-4 text-red-400"
            >
              {t(formError)}
            </div>
          )}

          <label className="block">

            <span className="mb-2 block">
              {t('community.title')}
            </span>

            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={t('community.titlePlaceholder')}
              maxLength={200}
              disabled={isCreating}
              className={inputClass}
            />

            <span className="mt-2 block text-right text-xs text-slate-400">
              {title.length} / 200
            </span>

          </label>

          <label className="block">

            <span className="mb-2 block">
              {t('community.category')}
            </span>

            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              disabled={categoriesLoading || isCreating}
              className={inputClass}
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

          </label>

          {categoriesError && (
            <button
              type="button"
              onClick={() => refetchCategories()}
              className="text-red-400"
            >
              {labels.retry}
            </button>
          )}

          <label className="block">

            <span className="mb-2 block">
              {t('community.content')}
            </span>

            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder={t('community.contentPlaceholder')}
              rows={7}
              disabled={isCreating}
              className={inputClass}
            />

          </label>

          <div className="flex flex-wrap gap-3 border-t border-slate-700 pt-5">

            <button
              type="submit"
              disabled={
                isCreating ||
                categoriesLoading ||
                categoriesError
              }
              className={primaryButton}
            >

              {isCreating ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <PlusCircle size={20} />
              )}

              {isCreating
                ? t('community.submitting')
                : t('community.shareQuestion')}

            </button>

            <button
              type="button"
              onClick={closeQuestionForm}
              disabled={isCreating}
              className={secondaryButton}
            >
              {labels.cancel}
            </button>

          </div>

        </form>

      </dialog>

    </main>
  )
}

export default Community