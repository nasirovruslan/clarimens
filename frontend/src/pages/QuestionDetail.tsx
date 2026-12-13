import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FormEvent } from 'react'
import { useSelector } from 'react-redux'

import {
  Link,
  useParams,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import {
  ArrowLeft,
  MessageCircle,
  User,
  CalendarDays,
  Loader2,
  AlertCircle,
  Send,
  CheckCircle2,
  LogIn,
  Pencil,
  Trash2,
  X,
  Save,
} from 'lucide-react'

import type { RootState } from '../app/store'
import type { Answer } from '../services/api'

import {
  useGetQuestionByIdQuery,
  useGetAnswersByQuestionQuery,
  useGetCategoriesQuery,
  useCreateAnswerMutation,
  useUpdateQuestionMutation,
  useDeleteQuestionMutation,
  useUpdateAnswerMutation,
  useDeleteAnswerMutation,
} from '../services/api'

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none transition focus:border-lime-400'

const primaryButton =
  'flex items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50'

const cancelButton =
  'flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-slate-300 transition hover:bg-slate-800 disabled:opacity-50'

const editButton =
  'flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-400 transition hover:bg-sky-400/20 disabled:opacity-50'

const deleteButton =
  'flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-400/20 disabled:opacity-50'

const commonLabels = {
  az: {
    cancel: 'Ləğv et',
    save: 'Yadda saxla',
    retry: 'Yenidən yoxla',
    edit: 'Redaktə et',
    delete: 'Sil',
    login: 'Giriş',
    register: 'Qeydiyyat',
  },
  en: {
    cancel: 'Cancel',
    save: 'Save',
    retry: 'Try again',
    edit: 'Edit',
    delete: 'Delete',
    login: 'Log in',
    register: 'Register',
  },
  ru: {
    cancel: 'Отмена',
    save: 'Сохранить',
    retry: 'Повторить попытку',
    edit: 'Редактировать',
    delete: 'Удалить',
    login: 'Войти',
    register: 'Регистрация',
  },
}

function QuestionDetail() {
  const { t, i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const labels = commonLabels[language]

  const dateLocale =
    language === 'en'
      ? 'en-GB'
      : language === 'ru'
        ? 'ru-RU'
        : 'az-AZ'

  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const questionId = Number(id)

  const isValidId =
    Number.isSafeInteger(questionId) && questionId > 0

  const { user, isAuthenticated, isInitializing } =
    useSelector((state: RootState) => state.auth)

  // STATE

  const [answerContent, setAnswerContent] = useState('')

  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const [isEditingQuestion, setIsEditingQuestion] =
    useState(false)

  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [editCategoryId, setEditCategoryId] = useState('')

  const [editingAnswerId, setEditingAnswerId] =
    useState<number | null>(null)

  const [editAnswerContent, setEditAnswerContent] =
    useState('')

  // RTK QUERY — GET

  const {
    currentData: questionData,
    isFetching: questionFetching,
    isError: questionError,
    refetch: refetchQuestion,
  } = useGetQuestionByIdQuery(questionId, {
    skip: !isValidId,
  })

  const {
    currentData: answersData,
    isFetching: answersFetching,
    isError: answersError,
    refetch: refetchAnswers,
  } = useGetAnswersByQuestionQuery(questionId, {
    skip: !isValidId,
  })

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery(undefined, {
    skip: !isEditingQuestion,
  })

  // RTK QUERY — POST, PUT, DELETE

  const [createAnswer, { isLoading: isSubmitting }] =
    useCreateAnswerMutation()

  const [
    updateQuestion,
    { isLoading: isUpdatingQuestion },
  ] = useUpdateQuestionMutation()

  const [
    deleteQuestion,
    { isLoading: isDeletingQuestion },
  ] = useDeleteQuestionMutation()

  const [
    updateAnswer,
    { isLoading: isUpdatingAnswer },
  ] = useUpdateAnswerMutation()

  const [
    deleteAnswer,
    { isLoading: isDeletingAnswer },
  ] = useDeleteAnswerMutation()

  const question = questionData?.question
  const answers = answersData?.answers ?? []
  const categories = categoriesData?.categories ?? []

  const isBusy =
    isSubmitting ||
    isUpdatingQuestion ||
    isDeletingQuestion ||
    isUpdatingAnswer ||
    isDeletingAnswer

  // SƏLAHİYYƏT YOXLAMASI

  function canManage(authorId: number | null) {
    if (isInitializing || !isAuthenticated || !user) {
      return false
    }

    return (
      user.role === 'admin' ||
      user.id === authorId
    )
  }

  // SƏHİFƏNİN YUXARISINA KEÇİD

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [id])

  function handleGoBack() {
    const previousPage = location.state?.from

    if (
      typeof previousPage === 'string' &&
      (
        previousPage === '/community' ||
        previousPage.startsWith('/community?')
      )
    ) {
      navigate(-1)
    } else {
      navigate('/community', { replace: true })
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString(dateLocale)
  }

  function clearMessages() {
    setSuccessMessage('')
    setErrorMessage('')
  }

  // SUALI REDAKTƏ ETMƏK

  function startQuestionEdit() {
    if (!question || !canManage(question.author_id)) {
      return
    }

    clearMessages()

    setEditingAnswerId(null)
    setEditAnswerContent('')

    setEditTitle(question.title)
    setEditContent(question.content)
    setEditCategoryId(String(question.category_id))

    setIsEditingQuestion(true)
  }

  function cancelQuestionEdit() {
    setIsEditingQuestion(false)
    setEditTitle('')
    setEditContent('')
    setEditCategoryId('')
    clearMessages()
  }

  async function handleUpdateQuestion(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (
      !question ||
      !canManage(question.author_id) ||
      isBusy
    ) {
      return
    }

    clearMessages()

    if (
      !editTitle.trim() ||
      !editContent.trim() ||
      !editCategoryId
    ) {
      setErrorMessage('community.requiredFields')
      return
    }

    try {
      await updateQuestion({
        id: questionId,
        title: editTitle.trim(),
        content: editContent.trim(),
        category_id: Number(editCategoryId),
      }).unwrap()

      setIsEditingQuestion(false)

      setSuccessMessage('community.questionUpdated')
    } catch {
      setErrorMessage('community.questionUpdateError')
    }
  }

  // SUALI SİLMƏK

  async function handleDeleteQuestion() {
    if (
      !question ||
      !canManage(question.author_id) ||
      isBusy
    ) {
      return
    }

    const confirmed = window.confirm(
      t('community.confirmDeleteQuestion')
    )

    if (!confirmed) return

    clearMessages()

    try {
      await deleteQuestion(questionId).unwrap()

      handleGoBack()
    } catch {
      setErrorMessage('community.questionDeleteError')
    }
  }

  // YENİ CAVAB YARATMAQ

  async function handleCreateAnswer(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (isBusy || !question) return

    clearMessages()

    if (!isAuthenticated || !user || isInitializing) {
      setErrorMessage('community.answerLoginRequired')
      return
    }

    if (!answerContent.trim()) {
      setErrorMessage('community.enterAnswer')
      return
    }

    try {
      await createAnswer({
        question_id: questionId,
        content: answerContent.trim(),
      }).unwrap()

      setAnswerContent('')

      setSuccessMessage('community.answerCreated')
    } catch {
      setErrorMessage('community.answerCreateError')
    }
  }

  // CAVABI REDAKTƏ ETMƏK

  function startAnswerEdit(answer: Answer) {
    if (!canManage(answer.author_id)) return

    clearMessages()

    setIsEditingQuestion(false)
    setEditingAnswerId(answer.id)
    setEditAnswerContent(answer.content)
  }

  function cancelAnswerEdit() {
    setEditingAnswerId(null)
    setEditAnswerContent('')
    clearMessages()
  }

  async function handleUpdateAnswer(
    event: FormEvent<HTMLFormElement>,
    answer: Answer
  ) {
    event.preventDefault()

    if (!canManage(answer.author_id) || isBusy) {
      return
    }

    clearMessages()

    if (!editAnswerContent.trim()) {
      setErrorMessage('community.emptyAnswer')
      return
    }

    try {
      await updateAnswer({
        id: answer.id,
        content: editAnswerContent.trim(),
      }).unwrap()

      setEditingAnswerId(null)
      setEditAnswerContent('')

      setSuccessMessage('community.answerUpdated')
    } catch {
      setErrorMessage('community.answerUpdateError')
    }
  }

  // CAVABI SİLMƏK

  async function handleDeleteAnswer(answer: Answer) {
    if (!canManage(answer.author_id) || isBusy) {
      return
    }

    const confirmed = window.confirm(
      t('community.confirmDeleteAnswer')
    )

    if (!confirmed) return

    clearMessages()

    try {
      await deleteAnswer(answer.id).unwrap()

      if (editingAnswerId === answer.id) {
        setEditingAnswerId(null)
        setEditAnswerContent('')
      }

      setSuccessMessage('community.answerDeleted')
    } catch {
      setErrorMessage('community.answerDeleteError')
    }
  }

  // BİLDİRİŞLƏR

  function renderMessages() {
    return (
      <>
        {successMessage && (
          <div
            role="status"
            className="mb-5 flex items-center gap-3 rounded-xl border border-lime-400/30 bg-lime-400/10 p-4 text-lime-400"
          >
            <CheckCircle2 size={21} />

            {t(successMessage)}
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
          >
            <AlertCircle size={21} />

            {t(errorMessage)}
          </div>
        )}
      </>
    )
  }

  // LOADING

  if (questionFetching && !question) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">

        <div className="flex items-center gap-3">

          <Loader2
            className="animate-spin text-lime-400"
            size={30}
          />

          <span>
            {t('community.questionLoading')}
          </span>

        </div>

      </main>
    )
  }

  // ERROR

  if (!isValidId || questionError || !question) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">

        <div className="text-center">

          <AlertCircle
            size={48}
            className="mx-auto mb-4 text-red-400"
          />

          <h1 className="text-2xl font-bold">
            {t('community.questionError')}
          </h1>

          <p className="mt-3 text-slate-400">
            {t('community.questionErrorDescription')}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            <button
              type="button"
              onClick={handleGoBack}
              className={primaryButton}
            >
              {t('community.backToCommunity')}
            </button>

            {isValidId && questionError && (

              <button
                type="button"
                onClick={() => refetchQuestion()}
                className={cancelButton}
              >
                {labels.retry}
              </button>

            )}

          </div>

        </div>

      </main>
    )
  }

  // ƏSAS SƏHİFƏ

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <div className="mx-auto max-w-5xl px-5 py-12">

        {/* GERİ QAYIT */}

        <button
          type="button"
          onClick={handleGoBack}
          className="mb-8 flex items-center gap-2 font-medium text-lime-400 transition hover:text-lime-300"
        >

          <ArrowLeft size={20} />

          {t('community.backToCommunity')}

        </button>

        {renderMessages()}

        {/* SUAL */}

        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-9">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <span className="rounded-full bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-400">
              {question.category_name}
            </span>

            <span className="flex items-center gap-2 rounded-full bg-sky-400/10 px-4 py-2 text-sm text-sky-400">

              <MessageCircle size={17} />

              {t('community.answerCount', {
                count: Number(question.answers_count),
              })}

            </span>

          </div>

          {/* SUALI REDAKTƏ FORMASI */}

          {isEditingQuestion &&
          canManage(question.author_id) ? (

            <form
              onSubmit={handleUpdateQuestion}
              noValidate
              className="space-y-5"
            >

              <h2 className="text-2xl font-bold text-lime-400">
                {t('community.editQuestion')}
              </h2>

              <div>

                <label
                  htmlFor="edit-title"
                  className="mb-2 block text-sm text-slate-300"
                >
                  {t('community.title')}
                </label>

                <input
                  id="edit-title"
                  value={editTitle}
                  onChange={(event) =>
                    setEditTitle(event.target.value)
                  }
                  maxLength={200}
                  required
                  className={inputClass}
                />

              </div>

              <div>

                <label
                  htmlFor="edit-category"
                  className="mb-2 block text-sm text-slate-300"
                >
                  {t('community.category')}
                </label>

                <select
                  id="edit-category"
                  value={editCategoryId}
                  onChange={(event) =>
                    setEditCategoryId(event.target.value)
                  }
                  disabled={
                    categoriesLoading || categoriesError
                  }
                  required
                  className={inputClass}
                >

                  <option value="">
                    {categoriesLoading
                      ? t('community.categoriesLoading')
                      : t('community.selectCategory')}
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

                {categoriesError && (

                  <button
                    type="button"
                    onClick={() => refetchCategories()}
                    className="mt-2 text-sm text-red-400"
                  >
                    {t('community.categoriesError')}
                  </button>

                )}

              </div>

              <div>

                <label
                  htmlFor="edit-content"
                  className="mb-2 block text-sm text-slate-300"
                >
                  {t('community.questionContent')}
                </label>

                <textarea
                  id="edit-content"
                  value={editContent}
                  onChange={(event) =>
                    setEditContent(event.target.value)
                  }
                  rows={6}
                  required
                  className={inputClass}
                />

              </div>

              <div className="flex flex-wrap justify-end gap-3">

                <button
                  type="button"
                  onClick={cancelQuestionEdit}
                  disabled={isBusy}
                  className={cancelButton}
                >

                  <X size={18} />

                  {labels.cancel}

                </button>

                <button
                  type="submit"
                  disabled={
                    isBusy ||
                    categoriesLoading ||
                    categoriesError ||
                    !editTitle.trim() ||
                    !editContent.trim() ||
                    !editCategoryId
                  }
                  className={primaryButton}
                >

                  {isUpdatingQuestion ? (

                    <Loader2
                      size={18}
                      className="animate-spin"
                    />

                  ) : (

                    <Save size={18} />

                  )}

                  {isUpdatingQuestion
                    ? t('community.saving')
                    : labels.save}

                </button>

              </div>

            </form>

          ) : (

            <>

              <h1 className="break-words text-3xl font-bold leading-tight md:text-4xl">
                {question.title}
              </h1>

              <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-400">

                <span className="flex items-center gap-2">

                  <User size={17} />

                  {question.author_name ? (

                    <span translate="no">
                      {question.author_name}
                    </span>

                  ) : (

                    t('community.deletedUser')

                  )}

                </span>

                <span className="flex items-center gap-2">

                  <CalendarDays size={17} />

                  {formatDate(question.created_at)}

                </span>

              </div>

              <div className="mt-7 border-t border-slate-800 pt-7">

                <p className="whitespace-pre-wrap break-words text-lg leading-relaxed text-slate-300">
                  {question.content}
                </p>

              </div>

              {/* SUALIN İDARƏETMƏ DÜYMƏLƏRİ */}

              {canManage(question.author_id) && (

                <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-6">

                  <button
                    type="button"
                    onClick={startQuestionEdit}
                    disabled={isBusy}
                    className={editButton}
                  >

                    <Pencil size={17} />

                    {t('community.editQuestion')}

                  </button>

                  <button
                    type="button"
                    onClick={handleDeleteQuestion}
                    disabled={isBusy}
                    className={deleteButton}
                  >

                    <Trash2 size={17} />

                    {isDeletingQuestion
                      ? t('community.deleting')
                      : t('community.deleteQuestion')}

                  </button>

                </div>

              )}

            </>

          )}

        </article>

        {/* CAVABLAR */}

        <section className="mt-12">

          <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold">

            <MessageCircle className="text-lime-400" />

            {t('community.answers')} ({question.answers_count})

          </h2>

          {answersFetching && !answersData ? (

            <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-10">

              <Loader2 className="animate-spin text-lime-400" />

              {t('community.answersLoading')}

            </div>

          ) : answersError ? (

            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">

              <p>
                {t('community.answersError')}
              </p>

              <button
                type="button"
                onClick={() => refetchAnswers()}
                className="mt-4 rounded-lg border border-red-400 px-4 py-2"
              >
                {labels.retry}
              </button>

            </div>

          ) : answers.length === 0 ? (

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">

              <MessageCircle
                size={42}
                className="mx-auto mb-4 text-slate-500"
              />

              <h3 className="text-lg font-semibold">
                {t('community.noAnswers')}
              </h3>

              <p className="mt-2 text-slate-400">
                {t('community.firstAnswer')}
              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {answers.map((answer) => (

                <article
                  key={answer.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >

                  <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-400/10 text-lime-400">

                        <User size={21} />

                      </div>

                      <div>

                        <p className="font-semibold">

                          {answer.author_name ? (

                            <span translate="no">
                              {answer.author_name}
                            </span>

                          ) : (

                            t('community.deletedUser')

                          )}

                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(answer.created_at)}
                        </p>

                      </div>

                    </div>

                    {/* CAVABIN İDARƏETMƏ DÜYMƏLƏRİ */}

                    {canManage(answer.author_id) &&
                    editingAnswerId !== answer.id && (

                      <div className="flex flex-wrap gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            startAnswerEdit(answer)
                          }
                          disabled={isBusy}
                          className="flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-2 text-sm text-sky-400 transition hover:bg-sky-400/20 disabled:opacity-50"
                        >

                          <Pencil size={16} />

                          {labels.edit}

                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteAnswer(answer)
                          }
                          disabled={isBusy}
                          className="flex items-center gap-2 rounded-lg border border-red-400/30 bg-red-400/10 px-3 py-2 text-sm text-red-400 transition hover:bg-red-400/20 disabled:opacity-50"
                        >

                          <Trash2 size={16} />

                          {labels.delete}

                        </button>

                      </div>

                    )}

                  </div>

                  {/* CAVABIN REDAKTƏ FORMASI */}

                  {editingAnswerId === answer.id &&
                  canManage(answer.author_id) ? (

                    <form
                      noValidate
                      onSubmit={(event) =>
                        handleUpdateAnswer(event, answer)
                      }
                    >

                      <label
                        htmlFor={`edit-answer-${answer.id}`}
                        className="mb-2 block text-sm text-slate-300"
                      >
                        {t('community.editAnswer')}
                      </label>

                      <textarea
                        id={`edit-answer-${answer.id}`}
                        value={editAnswerContent}
                        onChange={(event) =>
                          setEditAnswerContent(
                            event.target.value
                          )
                        }
                        rows={5}
                        required
                        className={inputClass}
                      />

                      <div className="mt-4 flex flex-wrap justify-end gap-3">

                        <button
                          type="button"
                          onClick={cancelAnswerEdit}
                          disabled={isBusy}
                          className={cancelButton}
                        >

                          <X size={17} />

                          {labels.cancel}

                        </button>

                        <button
                          type="submit"
                          disabled={
                            isBusy ||
                            !editAnswerContent.trim()
                          }
                          className={primaryButton}
                        >

                          {isUpdatingAnswer ? (

                            <Loader2
                              size={17}
                              className="animate-spin"
                            />

                          ) : (

                            <Save size={17} />

                          )}

                          {isUpdatingAnswer
                            ? t('community.saving')
                            : labels.save}

                        </button>

                      </div>

                    </form>

                  ) : (

                    <p className="whitespace-pre-wrap break-words leading-relaxed text-slate-300">
                      {answer.content}
                    </p>

                  )}

                </article>

              ))}

            </div>

          )}

        </section>

        {/* YENİ CAVAB */}

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">

          <h2 className="mb-5 text-2xl font-bold">
            {t('community.shareYourAnswer')}
          </h2>

          {renderMessages()}

          {isInitializing ? (

            <p className="text-slate-400">
              {t('community.accountChecking')}
            </p>

          ) : isAuthenticated && user ? (

            <form
              onSubmit={handleCreateAnswer}
              noValidate
            >

              <label
                htmlFor="answer-content"
                className="mb-3 block text-sm font-medium text-slate-300"
              >
                {t('community.yourAnswer')}
              </label>

              <textarea
                id="answer-content"
                value={answerContent}
                onChange={(event) =>
                  setAnswerContent(event.target.value)
                }
                placeholder={t('community.answerPlaceholder')}
                rows={6}
                required
                className={inputClass}
              />

              <div className="mt-5 flex justify-end">

                <button
                  type="submit"
                  disabled={
                    isBusy || !answerContent.trim()
                  }
                  className={primaryButton}
                >

                  {isSubmitting ? (

                    <Loader2
                      size={19}
                      className="animate-spin"
                    />

                  ) : (

                    <Send size={19} />

                  )}

                  {isSubmitting
                    ? t('community.sharing')
                    : t('community.shareAnswer')}

                </button>

              </div>

            </form>

          ) : (

            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-7 text-center">

              <LogIn
                size={35}
                className="mx-auto mb-4 text-lime-400"
              />

              <p className="text-slate-300">
                {t('community.loginRequired')}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">

                <Link
                  to="/login"
                  className={primaryButton}
                >
                  {labels.login}
                </Link>

                <Link
                  to="/register"
                  className={cancelButton}
                >
                  {labels.register}
                </Link>

              </div>

            </div>

          )}

        </section>

        <button
          type="button"
          onClick={handleGoBack}
          className="mt-10 flex items-center gap-2 font-medium text-lime-400 transition hover:text-lime-300"
        >

          <ArrowLeft size={20} />

          {t('community.backToQuestions')}

        </button>

      </div>

    </main>
  )
}

export default QuestionDetail