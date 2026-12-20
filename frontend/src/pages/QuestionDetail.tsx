import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { useTranslation } from 'react-i18next'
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
  Send,
  Pencil,
  Trash2,
  X,
  Save,
} from 'lucide-react'

import ConfirmDelete from '../components/ConfirmDelete'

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
  'w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-emerald-400'

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-50'

const secondaryButton =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 transition hover:bg-slate-800 disabled:opacity-50'

const editButton =
  'inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-400 transition hover:bg-emerald-500/20 disabled:opacity-50'

const deleteButton =
  'inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400 transition hover:bg-red-500/20 disabled:opacity-50'

const labelsByLanguage = {
  az: {
    cancel: 'Ləğv et',
    save: 'Yadda saxla',
    edit: 'Redaktə et',
    delete: 'Sil',
    retry: 'Yenidən cəhd et',
    login: 'Giriş',
    register: 'Qeydiyyat',
  },
  en: {
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    retry: 'Try again',
    login: 'Log in',
    register: 'Register',
  },
  ru: {
    cancel: 'Отмена',
    save: 'Сохранить',
    edit: 'Редактировать',
    delete: 'Удалить',
    retry: 'Повторить',
    login: 'Войти',
    register: 'Регистрация',
  },
}

type DeleteTarget =
  | { kind: 'question'; name: string }
  | { kind: 'answer'; answer: Answer }

function QuestionDetail() {
  const { t, i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const labels = labelsByLanguage[language]

  const dateLocale =
    language === 'en'
      ? 'en-GB'
      : language === 'ru'
        ? 'ru-RU'
        : 'az-AZ'

  const { id } = useParams()

  const navigate = useNavigate()
  const location = useLocation()

  const questionId = Number(id)

  const isValidId =
    Number.isSafeInteger(questionId) && questionId > 0

  const { user, isAuthenticated, isInitializing } =
    useSelector((state: RootState) => state.auth)

  const dialogRef = useRef<HTMLDialogElement>(null)

  const [answerContent, setAnswerContent] = useState('')

  const [successMessage, setSuccessMessage] = useState(
    location.state?.created
      ? 'community.questionCreated'
      : ''
  )

  const [errorMessage, setErrorMessage] = useState('')

  const [isEditingQuestion, setIsEditingQuestion] =
    useState(false)

  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [editCategoryId, setEditCategoryId] = useState('')

  const [editingAnswer, setEditingAnswer] =
    useState<Answer | null>(null)

  const [editAnswerContent, setEditAnswerContent] =
    useState('')

  const [deleteTarget, setDeleteTarget] =
    useState<DeleteTarget | null>(null)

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

  const [createAnswer, { isLoading: isSubmitting }] =
    useCreateAnswerMutation()

  const [updateQuestion, { isLoading: isUpdatingQuestion }] =
    useUpdateQuestionMutation()

  const [deleteQuestion, { isLoading: isDeletingQuestion }] =
    useDeleteQuestionMutation()

  const [updateAnswer, { isLoading: isUpdatingAnswer }] =
    useUpdateAnswerMutation()

  const [deleteAnswer, { isLoading: isDeletingAnswer }] =
    useDeleteAnswerMutation()

  const question = questionData?.question
  const answers = answersData?.answers ?? []
  const categories = categoriesData?.categories ?? []

  const isDeleting =
    isDeletingQuestion || isDeletingAnswer

  const isBusy =
    isSubmitting ||
    isUpdatingQuestion ||
    isDeleting ||
    isUpdatingAnswer

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [id])

  useEffect(() => {
    const dialog = dialogRef.current

    if (
      (isEditingQuestion || editingAnswer) &&
      dialog &&
      !dialog.open
    ) {
      dialog.showModal()
    }
  }, [isEditingQuestion, editingAnswer])

  function canManage(authorId: number | null) {
    if (!isAuthenticated || isInitializing || !user) {
      return false
    }

    return (
      user.role === 'admin' ||
      user.id === authorId
    )
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString(dateLocale)
  }

  function goBack() {
    const previous = location.state?.from

    if (
      typeof previous === 'string' &&
      (
        previous === '/community' ||
        previous.startsWith('/community?')
      )
    ) {
      navigate(previous, { replace: true })
    } else {
      navigate('/community', { replace: true })
    }
  }

  function clearMessages() {
    setErrorMessage('')
    setSuccessMessage('')
  }

  function startQuestionEdit() {
    if (!question || !canManage(question.author_id)) {
      return
    }

    clearMessages()

    setEditTitle(question.title)
    setEditContent(question.content)
    setEditCategoryId(String(question.category_id))

    setEditingAnswer(null)
    setIsEditingQuestion(true)
  }

  function startAnswerEdit(answer: Answer) {
    if (!canManage(answer.author_id)) return

    clearMessages()

    setIsEditingQuestion(false)
    setEditingAnswer(answer)
    setEditAnswerContent(answer.content)
  }

  function closeEditor() {
    if (isBusy) return

    dialogRef.current?.close()

    setIsEditingQuestion(false)
    setEditingAnswer(null)
    setErrorMessage('')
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

      dialogRef.current?.close()

      setIsEditingQuestion(false)

      await refetchQuestion()

      setSuccessMessage('community.questionUpdated')

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })

    } catch {
      setErrorMessage('community.questionUpdateError')
    }
  }

  async function handleCreateAnswer(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (isBusy || !question) return

    clearMessages()

    if (!isAuthenticated || !user || isInitializing) {
      navigate('/login')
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

      await Promise.all([
        refetchQuestion(),
        refetchAnswers(),
      ])

      setSuccessMessage('community.answerCreated')

      document.getElementById('answers-section')
        ?.scrollIntoView({ behavior: 'smooth' })

    } catch {
      setErrorMessage('community.answerCreateError')

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }

  async function handleUpdateAnswer(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (
      !editingAnswer ||
      !canManage(editingAnswer.author_id) ||
      isBusy
    ) {
      return
    }

    clearMessages()

    if (!editAnswerContent.trim()) {
      setErrorMessage('community.emptyAnswer')
      return
    }

    const answerId = editingAnswer.id

    try {
      await updateAnswer({
        id: answerId,
        content: editAnswerContent.trim(),
      }).unwrap()

      dialogRef.current?.close()

      setEditingAnswer(null)

      await refetchAnswers()

      setSuccessMessage('community.answerUpdated')

      document.getElementById(`answer-${answerId}`)
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })

    } catch {
      setErrorMessage('community.answerUpdateError')
    }
  }

  async function confirmDeletion() {
    if (!deleteTarget || isBusy) return

    clearMessages()

    if (deleteTarget.kind === 'question') {
      if (!question || !canManage(question.author_id)) {
        return
      }

      try {
        await deleteQuestion(questionId).unwrap()

        setDeleteTarget(null)

        goBack()

      } catch {
        setDeleteTarget(null)
        setErrorMessage('community.questionDeleteError')

        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }

    } else {
      const answer = deleteTarget.answer

      if (!canManage(answer.author_id)) return

      try {
        await deleteAnswer(answer.id).unwrap()

        setDeleteTarget(null)

        await Promise.all([
          refetchQuestion(),
          refetchAnswers(),
        ])

        setSuccessMessage('community.answerDeleted')

      } catch {
        setDeleteTarget(null)
        setErrorMessage('community.answerDeleteError')

        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }
    }
  }

  if (questionFetching && !question) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">

        <Loader2
          size={35}
          className="animate-spin text-emerald-400"
        />

      </main>
    )
  }

  if (!isValidId || questionError || !question) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-center text-white">

        <h2 className="mb-5 text-2xl text-red-400">
          {t('community.questionError')}
        </h2>

        <div className="flex justify-center gap-3">

          {isValidId && (
            <button
              onClick={() => refetchQuestion()}
              className={primaryButton}
            >
              {labels.retry}
            </button>
          )}

          <Link
            to="/community"
            className={secondaryButton}
          >
            {t('community.backToCommunity')}
          </Link>

        </div>

      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">

      <div className="mx-auto max-w-5xl">

        <button
          onClick={goBack}
          className="mb-8 flex items-center gap-2 text-emerald-400"
        >
          <ArrowLeft size={20} />
          {t('community.backToCommunity')}
        </button>

        {successMessage && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400"
          >
            {t(successMessage)}
          </div>
        )}

        {errorMessage &&
          !isEditingQuestion &&
          !editingAnswer && (
            <div
              role="alert"
              className="mb-5 rounded-xl bg-red-500/10 p-4 text-red-400"
            >
              {t(errorMessage)}
            </div>
        )}

        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-7 md:p-10">

          <span className="rounded-lg bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
            {question.category_name}
          </span>

          <h1 className="mt-6 break-words text-3xl font-bold md:text-4xl">
            {question.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-400">

            <span className="flex items-center gap-2">
              <User size={18} />

              {question.author_name ||
                t('community.deletedUser')}

            </span>

            <span className="flex items-center gap-2">
              <CalendarDays size={18} />
              {formatDate(question.created_at)}
            </span>

            <span className="flex items-center gap-2">
              <MessageCircle size={18} />

              {t('community.answerCount', {
                count: Number(question.answers_count),
              })}

            </span>

          </div>

          <p className="mt-8 whitespace-pre-wrap break-words text-lg leading-relaxed text-slate-300">
            {question.content}
          </p>

          {canManage(question.author_id) && (

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800 pt-6">

              <button
                onClick={startQuestionEdit}
                disabled={isBusy}
                className={editButton}
              >
                <Pencil size={17} />
                {labels.edit}
              </button>

              <button
                onClick={() =>
                  setDeleteTarget({
                    kind: 'question',
                    name: question.title,
                  })
                }
                disabled={isBusy}
                className={deleteButton}
              >
                <Trash2 size={17} />
                {labels.delete}
              </button>

            </div>

          )}

        </article>

        <section
          id="answers-section"
          className="mt-10 scroll-mt-28"
        >

          <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold">

            <MessageCircle className="text-emerald-400" />

            {t('community.answers')} ({question.answers_count})

          </h2>

          {answersFetching && !answersData ? (

            <Loader2 className="animate-spin text-emerald-400" />

          ) : answersError ? (

            <div className="rounded-xl border border-red-500/30 p-5">

              <p className="mb-3 text-red-400">
                {t('community.answersError')}
              </p>

              <button
                onClick={() => refetchAnswers()}
                className={primaryButton}
              >
                {labels.retry}
              </button>

            </div>

          ) : answers.length === 0 ? (

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">

              <p className="text-slate-400">
                {t('community.noAnswers')}
              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {answers.map((answer) => (

                <article
                  id={`answer-${answer.id}`}
                  key={answer.id}
                  className="scroll-mt-28 rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>

                      <h3 className="flex items-center gap-2 font-bold">

                        <User
                          size={18}
                          className="text-emerald-400"
                        />

                        {answer.author_name ||
                          t('community.deletedUser')}

                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        {formatDate(answer.created_at)}
                      </p>

                    </div>

                    {canManage(answer.author_id) && (

                      <div className="flex gap-2">

                        <button
                          onClick={() => startAnswerEdit(answer)}
                          disabled={isBusy}
                          className={editButton}
                        >
                          <Pencil size={16} />
                          {labels.edit}
                        </button>

                        <button
                          onClick={() =>
                            setDeleteTarget({
                              kind: 'answer',
                              answer,
                            })
                          }
                          disabled={isBusy}
                          className={deleteButton}
                        >
                          <Trash2 size={16} />
                          {labels.delete}
                        </button>

                      </div>

                    )}

                  </div>

                  <p className="mt-5 whitespace-pre-wrap break-words leading-relaxed text-slate-300">
                    {answer.content}
                  </p>

                </article>

              ))}

            </div>

          )}

        </section>

        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="mb-5 text-2xl font-bold">
            {t('community.shareYourAnswer')}
          </h2>

          {isInitializing ? (

            <p className="text-slate-400">
              {t('community.accountChecking')}
            </p>

          ) : isAuthenticated && user ? (

            <form onSubmit={handleCreateAnswer}>

              <textarea
                value={answerContent}
                onChange={(event) =>
                  setAnswerContent(event.target.value)
                }
                placeholder={t('community.answerPlaceholder')}
                rows={6}
                required
                className={inputClass}
              />

              <div className="mt-4 flex justify-end">

                <button
                  type="submit"
                  disabled={isBusy || !answerContent.trim()}
                  className={primaryButton}
                >

                  {isSubmitting ? (
                    <Loader2 size={19} className="animate-spin" />
                  ) : (
                    <Send size={19} />
                  )}

                  {t('community.shareAnswer')}

                </button>

              </div>

            </form>

          ) : (

            <div className="rounded-xl border border-slate-700 p-6 text-center">

              <p className="mb-5 text-slate-400">
                {t('community.loginRequired')}
              </p>

              <div className="flex justify-center gap-3">

                <Link
                  to="/login"
                  className={primaryButton}
                >
                  {labels.login}
                </Link>

                <Link
                  to="/register"
                  className={secondaryButton}
                >
                  {labels.register}
                </Link>

              </div>

            </div>

          )}

        </section>

      </div>

      {(isEditingQuestion || editingAnswer) && (

        <dialog
          ref={dialogRef}
          onCancel={(event) => {
            event.preventDefault()
            closeEditor()
          }}
          className="fixed inset-0 m-auto max-h-[90dvh] w-[94%] max-w-3xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-7 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >

          <div className="mb-6 flex items-center justify-between">

            <h2 className="text-2xl font-bold text-emerald-400">

              {isEditingQuestion
                ? t('community.editQuestion')
                : t('community.editAnswer')}

            </h2>

            <button
              type="button"
              onClick={closeEditor}
              disabled={isBusy}
              aria-label={labels.cancel}
              className="rounded-xl p-2 hover:bg-slate-800"
            >
              <X size={24} />
            </button>

          </div>

          <form
            onSubmit={
              isEditingQuestion
                ? handleUpdateQuestion
                : handleUpdateAnswer
            }
            className="space-y-5"
          >

            {isEditingQuestion ? (

              <>

                <label className="block">

                  <span className="mb-2 block">
                    {t('community.title')}
                  </span>

                  <input
                    value={editTitle}
                    onChange={(event) =>
                      setEditTitle(event.target.value)
                    }
                    maxLength={200}
                    required
                    className={inputClass}
                  />

                </label>

                <label className="block">

                  <span className="mb-2 block">
                    {t('community.category')}
                  </span>

                  <select
                    value={editCategoryId}
                    onChange={(event) =>
                      setEditCategoryId(event.target.value)
                    }
                    disabled={categoriesLoading || categoriesError}
                    required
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
                    {t('community.questionContent')}
                  </span>

                  <textarea
                    value={editContent}
                    onChange={(event) =>
                      setEditContent(event.target.value)
                    }
                    rows={7}
                    required
                    className={inputClass}
                  />

                </label>

              </>

            ) : (

              <textarea
                value={editAnswerContent}
                onChange={(event) =>
                  setEditAnswerContent(event.target.value)
                }
                rows={7}
                required
                className={inputClass}
              />

            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl bg-red-500/10 p-4 text-red-400"
              >
                {t(errorMessage)}
              </div>
            )}

            <div className="flex justify-end gap-3">

              <button
                type="button"
                onClick={closeEditor}
                disabled={isBusy}
                className={secondaryButton}
              >
                {labels.cancel}
              </button>

              <button
                type="submit"
                disabled={
                  isBusy ||
                  (
                    isEditingQuestion &&
                    (categoriesLoading || categoriesError)
                  )
                }
                className={primaryButton}
              >

                {isBusy ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}

                {labels.save}

              </button>

            </div>

          </form>

        </dialog>

      )}

      {deleteTarget && (

        <ConfirmDelete
          name={
            deleteTarget.kind === 'question'
              ? deleteTarget.name
              : deleteTarget.answer.content
          }
          isDeleting={isDeleting}
          onConfirm={confirmDeletion}
          onCancel={() => {
            if (!isDeleting) {
              setDeleteTarget(null)
            }
          }}
        />

      )}

    </main>
  )
}

export default QuestionDetail