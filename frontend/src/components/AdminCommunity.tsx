import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import {
  MessagesSquare,
  MessageCircle,
  Search,
  Pencil,
  Trash2,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

import {
  useGetQuestionsQuery,
  useGetCategoriesQuery,
  useGetAnswersByQuestionQuery,
  useUpdateQuestionMutation,
  useDeleteQuestionMutation,
  useUpdateAnswerMutation,
  useDeleteAnswerMutation,
} from '../services/api'

import type { Question, Answer } from '../services/api'

// ==========================================
// ÜÇDİLLİ TƏRCÜMƏLƏR
// ==========================================

const moderationTranslations = {
  az: {
    title: 'KNOWHUB moderasiyası',

    description:
      'İstifadəçilərin suallarını və cavablarını idarə edin.',

    refresh: 'Yenilə',

    totalQuestions: 'Ümumi suallar',
    totalAnswers: 'Ümumi cavablar',

    searchPlaceholder: 'Sual və ya müəllif axtar...',
    searchLabel: 'Sualların axtarışı',

    allCategories: 'Bütün kateqoriyalar',
    categoryFilter: 'Kateqoriya üzrə filtr',

    displayed: 'Göstərilir',

    questionsLoading: 'Suallar yüklənir...',

    questionsError:
      'Sualları yükləmək mümkün olmadı.',

    noQuestions: 'Sual tapılmadı.',

    author: 'Müəllif',
    deletedUser: 'Silinmiş istifadəçi',

    edit: 'Redaktə et',
    delete: 'Sil',

    viewQuestion: 'Suala bax',
    answers: 'Cavablar',

    editQuestion: 'Sualı redaktə et',

    questionTitle: 'Sualın başlığı',
    questionContent: 'Sualın məzmunu',
    category: 'Kateqoriya',

    updating: 'Yenilənir...',
    save: 'Yadda saxla',
    cancel: 'Ləğv et',

    questionAnswers: 'Suala verilmiş cavablar',

    answersLoading: 'Cavablar yüklənir...',

    answersError:
      'Cavabları yükləmək mümkün olmadı.',

    noAnswers: 'Hələ cavab yoxdur.',

    answerContent: 'Cavabın məzmunu',

    requiredFields: 'Bütün vacib xanaları doldurun.',
    emptyAnswer: 'Cavab boş ola bilməz.',

    questionUpdated: 'Sual uğurla yeniləndi!',
    questionDeleted: 'Sual uğurla silindi!',

    answerUpdated: 'Cavab uğurla yeniləndi!',
    answerDeleted: 'Cavab uğurla silindi!',

    questionUpdateError:
      'Sual yenilənərkən xəta baş verdi.',

    questionDeleteError:
      'Sual silinərkən xəta baş verdi.',

    answerUpdateError:
      'Cavab yenilənərkən xəta baş verdi.',

    answerDeleteError:
      'Cavab silinərkən xəta baş verdi.',

    confirmDeleteQuestion: (title: string) =>
      `"${title}" sualını silmək istəyirsiniz?\n\nBu suala aid bütün cavablar da silinəcək.`,

    confirmDeleteAnswer:
      'Bu cavabı silmək istəyirsiniz?',
  },

  en: {
    title: 'KNOWHUB moderation',

    description:
      'Manage questions and answers submitted by users.',

    refresh: 'Refresh',

    totalQuestions: 'Total questions',
    totalAnswers: 'Total answers',

    searchPlaceholder: 'Search questions or authors...',
    searchLabel: 'Search questions',

    allCategories: 'All categories',
    categoryFilter: 'Filter by category',

    displayed: 'Displayed',

    questionsLoading: 'Loading questions...',

    questionsError:
      'Unable to load questions.',

    noQuestions: 'No questions found.',

    author: 'Author',
    deletedUser: 'Deleted user',

    edit: 'Edit',
    delete: 'Delete',

    viewQuestion: 'View question',
    answers: 'Answers',

    editQuestion: 'Edit question',

    questionTitle: 'Question title',
    questionContent: 'Question content',
    category: 'Category',

    updating: 'Updating...',
    save: 'Save',
    cancel: 'Cancel',

    questionAnswers: 'Answers to this question',

    answersLoading: 'Loading answers...',

    answersError:
      'Unable to load answers.',

    noAnswers: 'No answers yet.',

    answerContent: 'Answer content',

    requiredFields: 'Please fill in all required fields.',
    emptyAnswer: 'The answer cannot be empty.',

    questionUpdated: 'Question updated successfully!',
    questionDeleted: 'Question deleted successfully!',

    answerUpdated: 'Answer updated successfully!',
    answerDeleted: 'Answer deleted successfully!',

    questionUpdateError:
      'An error occurred while updating the question.',

    questionDeleteError:
      'An error occurred while deleting the question.',

    answerUpdateError:
      'An error occurred while updating the answer.',

    answerDeleteError:
      'An error occurred while deleting the answer.',

    confirmDeleteQuestion: (title: string) =>
      `Do you want to delete the question "${title}"?\n\nAll answers associated with this question will also be deleted.`,

    confirmDeleteAnswer:
      'Do you want to delete this answer?',
  },

  ru: {
    title: 'Модерация KNOWHUB',

    description:
      'Управляйте вопросами и ответами пользователей.',

    refresh: 'Обновить',

    totalQuestions: 'Всего вопросов',
    totalAnswers: 'Всего ответов',

    searchPlaceholder: 'Поиск вопросов или авторов...',
    searchLabel: 'Поиск вопросов',

    allCategories: 'Все категории',
    categoryFilter: 'Фильтр по категории',

    displayed: 'Показано',

    questionsLoading: 'Загрузка вопросов...',

    questionsError:
      'Не удалось загрузить вопросы.',

    noQuestions: 'Вопросы не найдены.',

    author: 'Автор',
    deletedUser: 'Удалённый пользователь',

    edit: 'Редактировать',
    delete: 'Удалить',

    viewQuestion: 'Посмотреть вопрос',
    answers: 'Ответы',

    editQuestion: 'Редактировать вопрос',

    questionTitle: 'Заголовок вопроса',
    questionContent: 'Содержание вопроса',
    category: 'Категория',

    updating: 'Обновление...',
    save: 'Сохранить',
    cancel: 'Отмена',

    questionAnswers: 'Ответы на этот вопрос',

    answersLoading: 'Загрузка ответов...',

    answersError:
      'Не удалось загрузить ответы.',

    noAnswers: 'Ответов пока нет.',

    answerContent: 'Содержание ответа',

    requiredFields: 'Заполните все обязательные поля.',
    emptyAnswer: 'Ответ не может быть пустым.',

    questionUpdated: 'Вопрос успешно обновлён!',
    questionDeleted: 'Вопрос успешно удалён!',

    answerUpdated: 'Ответ успешно обновлён!',
    answerDeleted: 'Ответ успешно удалён!',

    questionUpdateError:
      'Произошла ошибка при обновлении вопроса.',

    questionDeleteError:
      'Произошла ошибка при удалении вопроса.',

    answerUpdateError:
      'Произошла ошибка при обновлении ответа.',

    answerDeleteError:
      'Произошла ошибка при удалении ответа.',

    confirmDeleteQuestion: (title: string) =>
      `Вы хотите удалить вопрос «${title}»?\n\nВсе ответы на этот вопрос также будут удалены.`,

    confirmDeleteAnswer:
      'Вы хотите удалить этот ответ?',
  },
}

type SuccessMessage =
  | ''
  | 'questionUpdated'
  | 'questionDeleted'
  | 'answerUpdated'
  | 'answerDeleted'

type ErrorMessage =
  | ''
  | 'requiredFields'
  | 'emptyAnswer'
  | 'questionUpdateError'
  | 'questionDeleteError'
  | 'answerUpdateError'
  | 'answerDeleteError'

// ==========================================
// ÜMUMİ CSS SİNİFLƏRİ
// ==========================================

const inputClass =
  'w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-lime-400 disabled:opacity-50'

const editButton =
  'rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-sm text-sky-400 hover:bg-sky-500/20 disabled:opacity-50'

const deleteButton =
  'rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20 disabled:opacity-50'

// ==========================================
// ADMIN COMMUNITY COMPONENT
// ==========================================

function AdminCommunity() {
  const { i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const text = moderationTranslations[language]

  const dateLocale =
    language === 'en'
      ? 'en-GB'
      : language === 'ru'
        ? 'ru-RU'
        : 'az-AZ'

  function formatDate(value: string) {
    if (language === 'az') {
      return value.slice(0, 10)
    }

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) {
      return value.slice(0, 10)
    }

    return date.toLocaleDateString(dateLocale, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'UTC',
    })
  }

  // ==========================================
  // STATE
  // ==========================================

  const [search, setSearch] = useState('')

  const [categoryFilter, setCategoryFilter] =
    useState('all')

  const [expandedQuestionId, setExpandedQuestionId] =
    useState<number | null>(null)

  const [editingQuestion, setEditingQuestion] =
    useState<Question | null>(null)

  const [editingAnswer, setEditingAnswer] =
    useState<Answer | null>(null)

  const [successMessage, setSuccessMessage] =
    useState<SuccessMessage>('')

  const [errorMessage, setErrorMessage] =
    useState<ErrorMessage>('')

  // ==========================================
  // RTK QUERY
  // ==========================================

  const {
    data: questionsData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetQuestionsQuery()

  const {
    data: categoriesData,
  } = useGetCategoriesQuery()

  const {
    currentData: answersData,
    isFetching: answersLoading,
    isError: answersError,
  } = useGetAnswersByQuestionQuery(
    expandedQuestionId ?? 0,
    {
      skip: expandedQuestionId === null,
    }
  )

  const [updateQuestion, { isLoading: updatingQuestion }] =
    useUpdateQuestionMutation()

  const [deleteQuestion, { isLoading: deletingQuestion }] =
    useDeleteQuestionMutation()

  const [updateAnswer, { isLoading: updatingAnswer }] =
    useUpdateAnswerMutation()

  const [deleteAnswer, { isLoading: deletingAnswer }] =
    useDeleteAnswerMutation()

  const busy =
    updatingQuestion ||
    deletingQuestion ||
    updatingAnswer ||
    deletingAnswer

  const questions = questionsData?.questions ?? []

  const categories = categoriesData?.categories ?? []

  const answers = answersData?.answers ?? []

  // ==========================================
  // STATİSTİKA
  // ==========================================

  const totalAnswers = questions.reduce(
    (total, question) =>
      total + Number(question.answers_count),
    0
  )

  // ==========================================
  // AXTARIŞ VƏ FİLTR
  // ==========================================

  const filteredQuestions = questions.filter((question) => {
    const query = search.trim().toLocaleLowerCase('az')

    const matchesSearch =
      question.title
        .toLocaleLowerCase('az')
        .includes(query) ||

      question.content
        .toLocaleLowerCase('az')
        .includes(query) ||

      (question.author_name ?? '')
        .toLocaleLowerCase('az')
        .includes(query)

    const matchesCategory =
      categoryFilter === 'all' ||
      String(question.category_id) === categoryFilter

    return matchesSearch && matchesCategory
  })

  // ==========================================
  // BİLDİRİŞLƏRİN TƏMİZLƏNMƏSİ
  // ==========================================

  function clearMessages() {
    setSuccessMessage('')
    setErrorMessage('')
  }

  // ==========================================
  // SUALIN YENİLƏNMƏSİ
  // ==========================================

  async function handleUpdateQuestion(event: FormEvent) {
    event.preventDefault()

    if (!editingQuestion || busy) return

    clearMessages()

    if (
      !editingQuestion.title.trim() ||
      !editingQuestion.content.trim()
    ) {
      setErrorMessage('requiredFields')
      return
    }

    try {
      await updateQuestion({
        id: editingQuestion.id,
        title: editingQuestion.title.trim(),
        content: editingQuestion.content.trim(),
        category_id: editingQuestion.category_id,
      }).unwrap()

      setEditingQuestion(null)

      setSuccessMessage('questionUpdated')

    } catch {
      setErrorMessage('questionUpdateError')
    }
  }

  // ==========================================
  // SUALIN SİLİNMƏSİ
  // ==========================================

  async function handleDeleteQuestion(question: Question) {
    if (busy) return

    const confirmed = window.confirm(
      text.confirmDeleteQuestion(question.title)
    )

    if (!confirmed) return

    clearMessages()

    try {
      await deleteQuestion(question.id).unwrap()

      if (expandedQuestionId === question.id) {
        setExpandedQuestionId(null)
        setEditingAnswer(null)
      }

      if (editingQuestion?.id === question.id) {
        setEditingQuestion(null)
      }

      setSuccessMessage('questionDeleted')

    } catch {
      setErrorMessage('questionDeleteError')
    }
  }

  // ==========================================
  // CAVABIN YENİLƏNMƏSİ
  // ==========================================

  async function handleUpdateAnswer(event: FormEvent) {
    event.preventDefault()

    if (!editingAnswer || busy) return

    clearMessages()

    if (!editingAnswer.content.trim()) {
      setErrorMessage('emptyAnswer')
      return
    }

    try {
      await updateAnswer({
        id: editingAnswer.id,
        content: editingAnswer.content.trim(),
      }).unwrap()

      setEditingAnswer(null)

      setSuccessMessage('answerUpdated')

    } catch {
      setErrorMessage('answerUpdateError')
    }
  }

  // ==========================================
  // CAVABIN SİLİNMƏSİ
  // ==========================================

  async function handleDeleteAnswer(answer: Answer) {
    if (busy) return

    const confirmed = window.confirm(
      text.confirmDeleteAnswer
    )

    if (!confirmed) return

    clearMessages()

    try {
      await deleteAnswer(answer.id).unwrap()

      if (editingAnswer?.id === answer.id) {
        setEditingAnswer(null)
      }

      setSuccessMessage('answerDeleted')

    } catch {
      setErrorMessage('answerDeleteError')
    }
  }

  // ==========================================
  // İSTİFADƏÇİ İNTERFEYSİ
  // ==========================================

  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900 p-5 md:p-8">

      {/* BAŞLIQ */}

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h2 className="flex items-center gap-3 text-2xl font-bold text-white">

            <MessagesSquare className="text-lime-400" />

            {text.title}

          </h2>

          <p className="mt-2 text-sm text-slate-400">

            {text.description}

          </p>

        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching || busy}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-slate-300 hover:bg-white/5 disabled:opacity-50"
        >

          <RefreshCw
            size={17}
            className={isFetching ? 'animate-spin' : ''}
          />

          {text.refresh}

        </button>

      </div>

      {/* STATİSTİKA */}

      <div className="mb-8 grid gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-lime-500/20 bg-lime-500/5 p-5">

          <p className="text-sm text-slate-400">

            {text.totalQuestions}

          </p>

          <p className="mt-2 text-3xl font-bold text-lime-400">

            {questions.length}

          </p>

        </div>

        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-5">

          <p className="text-sm text-slate-400">

            {text.totalAnswers}

          </p>

          <p className="mt-2 text-3xl font-bold text-sky-400">

            {totalAnswers}

          </p>

        </div>

      </div>

      {/* UĞURLU ƏMƏLİYYAT BİLDİRİŞİ */}

      {successMessage && (

        <div
          role="status"
          className="mb-5 flex items-center gap-3 rounded-xl border border-lime-500/30 bg-lime-500/10 p-4 text-lime-400"
        >

          <CheckCircle size={20} />

          {text[successMessage]}

        </div>

      )}

      {/* XƏTA BİLDİRİŞİ */}

      {errorMessage && (

        <div
          role="alert"
          className="mb-5 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
        >

          <AlertCircle size={20} />

          {text[errorMessage]}

        </div>

      )}

      {/* AXTARIŞ VƏ FİLTR */}

      <div className="mb-6 grid gap-4 md:grid-cols-2">

        <div className="relative">

          <Search
            size={19}
            className="absolute left-4 top-3.5 text-slate-500"
          />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder={text.searchPlaceholder}
            aria-label={text.searchLabel}
            className={`${inputClass} pl-12`}
          />

        </div>

        <select
          value={categoryFilter}
          onChange={(event) =>
            setCategoryFilter(event.target.value)
          }
          aria-label={text.categoryFilter}
          className={inputClass}
        >

          <option value="all">

            {text.allCategories}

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

      <p className="mb-5 text-sm text-slate-400">

        {text.displayed}: {filteredQuestions.length} / {questions.length}

      </p>

      {/* YÜKLƏNMƏ */}

      {isLoading && (

        <p className="py-8 text-center text-slate-400">

          {text.questionsLoading}

        </p>

      )}

      {/* XƏTA */}

      {isError && (

        <p className="py-8 text-center text-red-400">

          {text.questionsError}

        </p>

      )}

      {/* SUAL TAPILMADI */}

      {!isLoading &&
        !isError &&
        filteredQuestions.length === 0 && (

          <p className="py-8 text-center text-slate-400">

            {text.noQuestions}

          </p>

        )}

      {/* SUALLARIN SİYAHISI */}

      <div className="space-y-5">

        {!isError && filteredQuestions.map((question) => (

          <div
            key={question.id}
            className="rounded-2xl border border-white/10 bg-slate-950/70 p-5"
          >

            <div className="mb-3 flex flex-wrap items-center gap-3">

              <span className="rounded-full bg-lime-500/10 px-3 py-1 text-xs text-lime-400">

                {question.category_name}

              </span>

              <span className="text-xs text-slate-500">

                ID: {question.id}

              </span>

            </div>

            <h3 className="text-lg font-semibold text-white">

              {question.title}

            </h3>

            <p className="mt-2 text-sm text-slate-400">

              {text.author}:{' '}

              {question.author_name ? (

                <span translate="no">

                  {question.author_name}

                </span>

              ) : (

                text.deletedUser

              )}

            </p>

            <p className="mt-1 text-xs text-slate-500">

              {formatDate(question.created_at)}

            </p>

            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">

              {question.content}

            </p>

            {/* SUAL ƏMƏLİYYATLARI */}

            <div className="mt-5 flex flex-wrap gap-2">

              {/* REDAKTƏ ET */}

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  clearMessages()
                  setEditingQuestion({ ...question })
                }}
                className={editButton}
              >

                <span className="flex items-center gap-2">

                  <Pencil size={15} />

                  {text.edit}

                </span>

              </button>

              {/* SUALI SİL */}

              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  handleDeleteQuestion(question)
                }
                className={deleteButton}
              >

                <span className="flex items-center gap-2">

                  <Trash2 size={15} />

                  {text.delete}

                </span>

              </button>

              {/* SUALA BAX */}

              <Link
                to={`/community/${question.id}`}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
              >

                <ExternalLink size={15} />

                {text.viewQuestion}

              </Link>

              {/* CAVABLARI GÖSTƏR */}

              <button
                type="button"
                disabled={busy}
                aria-expanded={
                  expandedQuestionId === question.id
                }
                onClick={() => {
                  setEditingAnswer(null)

                  setExpandedQuestionId(
                    expandedQuestionId === question.id
                      ? null
                      : question.id
                  )
                }}
                className="flex items-center gap-2 rounded-lg border border-lime-500/20 bg-lime-500/5 px-3 py-2 text-sm text-lime-400 disabled:opacity-50"
              >

                <MessageCircle size={15} />

                {text.answers} ({question.answers_count})

                {expandedQuestionId === question.id ? (

                  <ChevronUp size={15} />

                ) : (

                  <ChevronDown size={15} />

                )}

              </button>

            </div>

            {/* SUALIN REDAKTƏ FORMASI */}

            {editingQuestion?.id === question.id && (

              <form
                onSubmit={handleUpdateQuestion}
                className="mt-5 space-y-4 rounded-xl border border-sky-500/20 bg-sky-500/5 p-4"
              >

                <h4 className="font-semibold text-sky-400">

                  {text.editQuestion}

                </h4>

                {/* SUALIN BAŞLIĞI */}

                <input
                  required
                  maxLength={200}
                  disabled={busy}
                  aria-label={text.questionTitle}
                  placeholder={text.questionTitle}
                  value={editingQuestion.title}
                  onChange={(event) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      title: event.target.value,
                    })
                  }
                  className={inputClass}
                />

                {/* KATEQORİYA */}

                <select
                  required
                  disabled={busy}
                  aria-label={text.category}
                  value={editingQuestion.category_id}
                  onChange={(event) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      category_id: Number(event.target.value),
                    })
                  }
                  className={inputClass}
                >

                  {categories.map((category) => (

                    <option
                      key={category.id}
                      value={category.id}
                    >

                      {category.name}

                    </option>

                  ))}

                </select>

                {/* SUALIN MƏZMUNU */}

                <textarea
                  required
                  rows={5}
                  disabled={busy}
                  aria-label={text.questionContent}
                  placeholder={text.questionContent}
                  value={editingQuestion.content}
                  onChange={(event) =>
                    setEditingQuestion({
                      ...editingQuestion,
                      content: event.target.value,
                    })
                  }
                  className={inputClass}
                />

                {/* FORM DÜYMƏLƏRİ */}

                <div className="flex flex-wrap gap-3">

                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-lg bg-lime-400 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50"
                  >

                    {updatingQuestion
                      ? text.updating
                      : text.save}

                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      setEditingQuestion(null)
                    }
                    className="rounded-lg border border-white/10 px-4 py-2 text-slate-300 disabled:opacity-50"
                  >

                    {text.cancel}

                  </button>

                </div>

              </form>

            )}

            {/* CAVABLARIN MODERASİYASI */}

            {expandedQuestionId === question.id && (

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">

                <h4 className="font-semibold text-lime-400">

                  {text.questionAnswers}

                </h4>

                {/* CAVABLAR YÜKLƏNİR */}

                {answersLoading && (

                  <p className="text-sm text-slate-400">

                    {text.answersLoading}

                  </p>

                )}

                {/* CAVABLARIN XƏTASI */}

                {answersError && (

                  <p className="text-sm text-red-400">

                    {text.answersError}

                  </p>

                )}

                {/* CAVAB YOXDUR */}

                {!answersLoading &&
                  !answersError &&
                  answers.length === 0 && (

                    <p className="text-sm text-slate-500">

                      {text.noAnswers}

                    </p>

                  )}

                {/* CAVABLARIN SİYAHISI */}

                {!answersError && answers.map((answer) => (

                  <div
                    key={answer.id}
                    className="rounded-xl border border-white/10 bg-slate-900 p-4"
                  >

                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div>

                        <p className="font-semibold text-white">

                          {answer.author_name ? (

                            <span translate="no">

                              {answer.author_name}

                            </span>

                          ) : (

                            text.deletedUser

                          )}

                        </p>

                        <p className="mt-1 text-xs text-slate-500">

                          {formatDate(answer.created_at)}

                          {' · ID: '}

                          {answer.id}

                        </p>

                      </div>

                      {/* CAVAB ƏMƏLİYYATLARI */}

                      <div className="flex flex-wrap gap-2">

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => {
                            clearMessages()
                            setEditingAnswer({ ...answer })
                          }}
                          className={editButton}
                        >

                          {text.edit}

                        </button>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() =>
                            handleDeleteAnswer(answer)
                          }
                          className={deleteButton}
                        >

                          {text.delete}

                        </button>

                      </div>

                    </div>

                    {/* CAVABIN MƏZMUNU */}

                    <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">

                      {answer.content}

                    </p>

                    {/* CAVABIN REDAKTƏ FORMASI */}

                    {editingAnswer?.id === answer.id && (

                      <form
                        onSubmit={handleUpdateAnswer}
                        className="mt-4 space-y-3"
                      >

                        <textarea
                          required
                          rows={5}
                          disabled={busy}
                          aria-label={text.answerContent}
                          placeholder={text.answerContent}
                          value={editingAnswer.content}
                          onChange={(event) =>
                            setEditingAnswer({
                              ...editingAnswer,
                              content: event.target.value,
                            })
                          }
                          className={inputClass}
                        />

                        <div className="flex flex-wrap gap-3">

                          <button
                            type="submit"
                            disabled={busy}
                            className="rounded-lg bg-lime-400 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50"
                          >

                            {updatingAnswer
                              ? text.updating
                              : text.save}

                          </button>

                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              setEditingAnswer(null)
                            }
                            className="rounded-lg border border-white/10 px-4 py-2 text-slate-300 disabled:opacity-50"
                          >

                            {text.cancel}

                          </button>

                        </div>

                      </form>

                    )}

                  </div>

                ))}

              </div>

            )}

          </div>

        ))}

      </div>

    </section>
  )
}

export default AdminCommunity