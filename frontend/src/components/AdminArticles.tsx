import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import {
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  Search,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Eye,
  EyeOff,
} from 'lucide-react'

import {
  useGetAdminArticlesQuery,
  useGetCategoriesQuery,
  useCreateArticleMutation,
  useUpdateArticleMutation,
  useDeleteArticleMutation,
} from '../services/api'

import type {
  Article,
  CreateArticleRequest,
} from '../services/api'

// ==========================================
// ÜÇDİLLİ TƏRCÜMƏLƏR
// ==========================================

const articleTranslations = {
  az: {
    title: 'Məqalələrin idarə edilməsi',
    description: 'Məqalə yarat, redaktə et, yayımla və idarə et.',
    refresh: 'Yenilə',

    allArticles: 'Bütün məqalələr',
    published: 'Yayımlanmış',
    draft: 'Qaralama',

    editArticle: 'Məqaləni redaktə et',
    newArticle: 'Yeni məqalə yarat',
    cancel: 'Ləğv et',

    articleTitle: 'Məqalənin başlığı',
    titlePlaceholder: 'Məsələn: Elektrik enerjisi nədir?',

    slug: 'Slug — URL adı',
    slugPlaceholder: 'elektrik-enerjisi-nedir',

    category: 'Kateqoriya',
    selectCategory: 'Kateqoriya seçin',
    categoriesLoading: 'Kateqoriyalar yüklənir...',
    categoriesError: 'Kateqoriyaları yükləmək mümkün olmadı.',

    imageUrl: 'Şəkil URL-i (istəyə bağlı)',

    summary: 'Qısa açıqlama',
    summaryPlaceholder: 'Məqalənin qısa məzmununu yazın...',

    content: 'Məqalənin tam mətni',
    contentPlaceholder: 'Məqalənin tam mətnini yazın...',

    azSection: 'Azərbaycan dili',
    enSection: 'İngilis dili',
    ruSection: 'Rus dili',

    required: 'Məcburi',
    optional: 'İstəyə bağlı',

    translationInfo:
      'Tərcümə daxil edilmədikdə Azərbaycan dilindəki mətn göstəriləcək.',

    publishArticle: 'Məqaləni yayımla',
    publishDescription:
      'Seçilməzsə, məqalə qaralama kimi saxlanılacaq.',

    saving: 'Saxlanılır...',
    saveChanges: 'Dəyişiklikləri yadda saxla',
    createArticle: 'Məqalə yarat',

    searchPlaceholder: 'Üç dildə məqalə axtar...',
    searchLabel: 'Admin məqalə axtarışı',

    loadError: 'Məqalələri yükləmək mümkün olmadı.',
    retry: 'Yenidən yoxla',
    noArticles: 'Məqalə tapılmadı.',
    articleCount: 'Məqalə sayı',

    id: 'ID',
    titleColumn: 'Başlıq',
    languages: 'Dillər',
    status: 'Status',
    actions: 'Əməliyyatlar',

    publishedStatus: 'Yayımlanıb',

    edit: 'Redaktə',
    hide: 'Gizlət',
    publish: 'Yayımla',
    delete: 'Sil',
    deleting: 'Silinir...',

    requiredFields: 'Bütün vacib sahələri doldurun.',

    invalidSlug:
      'Slug yalnız kiçik latın hərfləri, rəqəmlər və defislərdən ibarət olmalıdır.',

    createSuccess: 'Məqalə uğurla yaradıldı.',
    updateSuccess: 'Məqalə uğurla yeniləndi.',
    deleteSuccess: 'Məqalə uğurla silindi.',
    hideSuccess: 'Məqalə uğurla gizlədildi.',
    publishSuccess: 'Məqalə uğurla yayımlandı.',

    saveError: 'Məqalə saxlanılarkən xəta baş verdi.',
    deleteError: 'Məqalə silinərkən xəta baş verdi.',
    statusError: 'Məqalənin statusu dəyişdirilərkən xəta baş verdi.',

    confirmDelete: (title: string) =>
      `"${title}" məqaləsini silmək istəyirsiniz?\n\nBu əməliyyat geri qaytarılmır.`,
  },

  en: {
    title: 'Article management',
    description: 'Create, edit, publish and manage articles.',
    refresh: 'Refresh',

    allArticles: 'All articles',
    published: 'Published',
    draft: 'Draft',

    editArticle: 'Edit article',
    newArticle: 'Create a new article',
    cancel: 'Cancel',

    articleTitle: 'Article title',
    titlePlaceholder: 'For example: What is electrical energy?',

    slug: 'Slug — URL name',
    slugPlaceholder: 'what-is-electrical-energy',

    category: 'Category',
    selectCategory: 'Select a category',
    categoriesLoading: 'Loading categories...',
    categoriesError: 'Unable to load categories.',

    imageUrl: 'Image URL (optional)',

    summary: 'Short description',
    summaryPlaceholder: 'Write a short summary of the article...',

    content: 'Full article content',
    contentPlaceholder: 'Write the full article content...',

    azSection: 'Azerbaijani',
    enSection: 'English',
    ruSection: 'Russian',

    required: 'Required',
    optional: 'Optional',

    translationInfo:
      'If a translation is missing, the Azerbaijani text will be displayed.',

    publishArticle: 'Publish article',
    publishDescription:
      'If unchecked, the article will be saved as a draft.',

    saving: 'Saving...',
    saveChanges: 'Save changes',
    createArticle: 'Create article',

    searchPlaceholder: 'Search articles in three languages...',
    searchLabel: 'Admin article search',

    loadError: 'Unable to load articles.',
    retry: 'Try again',
    noArticles: 'No articles found.',
    articleCount: 'Article count',

    id: 'ID',
    titleColumn: 'Title',
    languages: 'Languages',
    status: 'Status',
    actions: 'Actions',

    publishedStatus: 'Published',

    edit: 'Edit',
    hide: 'Hide',
    publish: 'Publish',
    delete: 'Delete',
    deleting: 'Deleting...',

    requiredFields: 'Please fill in all required fields.',

    invalidSlug:
      'The slug must contain only lowercase Latin letters, numbers and hyphens.',

    createSuccess: 'Article created successfully.',
    updateSuccess: 'Article updated successfully.',
    deleteSuccess: 'Article deleted successfully.',
    hideSuccess: 'Article hidden successfully.',
    publishSuccess: 'Article published successfully.',

    saveError: 'An error occurred while saving the article.',
    deleteError: 'An error occurred while deleting the article.',
    statusError: 'An error occurred while changing the article status.',

    confirmDelete: (title: string) =>
      `Do you want to delete the article "${title}"?\n\nThis action cannot be undone.`,
  },

  ru: {
    title: 'Управление статьями',
    description: 'Создавайте, редактируйте и публикуйте статьи.',
    refresh: 'Обновить',

    allArticles: 'Все статьи',
    published: 'Опубликованные',
    draft: 'Черновик',

    editArticle: 'Редактировать статью',
    newArticle: 'Создать новую статью',
    cancel: 'Отмена',

    articleTitle: 'Заголовок статьи',
    titlePlaceholder: 'Например: Что такое электрическая энергия?',

    slug: 'Slug — название URL',
    slugPlaceholder: 'elektricheskaya-energiya',

    category: 'Категория',
    selectCategory: 'Выберите категорию',
    categoriesLoading: 'Загрузка категорий...',
    categoriesError: 'Не удалось загрузить категории.',

    imageUrl: 'URL изображения (необязательно)',

    summary: 'Краткое описание',
    summaryPlaceholder: 'Напишите краткое содержание статьи...',

    content: 'Полный текст статьи',
    contentPlaceholder: 'Напишите полный текст статьи...',

    azSection: 'Азербайджанский язык',
    enSection: 'Английский язык',
    ruSection: 'Русский язык',

    required: 'Обязательно',
    optional: 'Необязательно',

    translationInfo:
      'Если перевод отсутствует, будет отображаться текст на азербайджанском языке.',

    publishArticle: 'Опубликовать статью',
    publishDescription:
      'Если не выбрано, статья будет сохранена как черновик.',

    saving: 'Сохранение...',
    saveChanges: 'Сохранить изменения',
    createArticle: 'Создать статью',

    searchPlaceholder: 'Поиск статей на трёх языках...',
    searchLabel: 'Поиск статей администратора',

    loadError: 'Не удалось загрузить статьи.',
    retry: 'Повторить попытку',
    noArticles: 'Статьи не найдены.',
    articleCount: 'Количество статей',

    id: 'ID',
    titleColumn: 'Заголовок',
    languages: 'Языки',
    status: 'Статус',
    actions: 'Действия',

    publishedStatus: 'Опубликовано',

    edit: 'Редактировать',
    hide: 'Скрыть',
    publish: 'Опубликовать',
    delete: 'Удалить',
    deleting: 'Удаление...',

    requiredFields: 'Заполните все обязательные поля.',

    invalidSlug:
      'Slug должен содержать только строчные латинские буквы, цифры и дефисы.',

    createSuccess: 'Статья успешно создана.',
    updateSuccess: 'Статья успешно обновлена.',
    deleteSuccess: 'Статья успешно удалена.',
    hideSuccess: 'Статья успешно скрыта.',
    publishSuccess: 'Статья успешно опубликована.',

    saveError: 'Произошла ошибка при сохранении статьи.',
    deleteError: 'Произошла ошибка при удалении статьи.',
    statusError: 'Произошла ошибка при изменении статуса статьи.',

    confirmDelete: (title: string) =>
      `Вы хотите удалить статью «${title}»?\n\nЭто действие нельзя отменить.`,
  },
}

type Language = 'az' | 'en' | 'ru'

type SuccessMessage =
  | ''
  | 'createSuccess'
  | 'updateSuccess'
  | 'deleteSuccess'
  | 'hideSuccess'
  | 'publishSuccess'

type ErrorMessage =
  | ''
  | 'requiredFields'
  | 'invalidSlug'
  | 'saveError'
  | 'deleteError'
  | 'statusError'

// ==========================================
// FORMUN İLKİN VƏZİYYƏTİ
// ==========================================

const initialForm = {
  title: '',
  title_en: '',
  title_ru: '',

  slug: '',

  summary: '',
  summary_en: '',
  summary_ru: '',

  content: '',
  content_en: '',
  content_ru: '',

  category_id: '',
  image_url: '',
  is_published: false,
}

const translationFields = [
  {
    language: 'en',
    section: 'enSection',
    title: 'title_en',
    summary: 'summary_en',
    content: 'content_en',
  },
  {
    language: 'ru',
    section: 'ruSection',
    title: 'title_ru',
    summary: 'summary_ru',
    content: 'content_ru',
  },
] as const

// ==========================================
// DİLƏ UYĞUN MƏTN
// ==========================================

function localizedText(
  az: string,
  en: string | null | undefined,
  ru: string | null | undefined,
  language: Language
) {
  if (language === 'en') {
    return en?.trim() || az
  }

  if (language === 'ru') {
    return ru?.trim() || az
  }

  return az
}

// ==========================================
// TƏRCÜMƏNİN TAMLIĞININ YOXLAMASI
// ==========================================

function isTranslationComplete(
  title: string | null | undefined,
  summary: string | null | undefined,
  content: string | null | undefined
) {
  return Boolean(
    title?.trim() &&
    summary?.trim() &&
    content?.trim()
  )
}

// ==========================================
// SLUG YARADILMASI
// ==========================================

function generateSlug(value: string) {
  const russianLetters: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    д: 'd',
    е: 'e',
    ё: 'yo',
    ж: 'zh',
    з: 'z',
    и: 'i',
    й: 'y',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'kh',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'shch',
    ъ: '',
    ы: 'y',
    ь: '',
    э: 'e',
    ю: 'yu',
    я: 'ya',
  }

  return value
    .toLocaleLowerCase('az')
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(
      /[а-яё]/g,
      (letter) => russianLetters[letter] ?? letter
    )
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 220)
    .replace(/-+$/g, '')
}

// ==========================================
// ADMIN ARTICLES COMPONENT
// ==========================================

function AdminArticles() {
  const { i18n } = useTranslation()

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    'az'
  ).split('-')[0]

  const language: Language =
    currentLanguage === 'en'
      ? 'en'
      : currentLanguage === 'ru'
        ? 'ru'
        : 'az'

  const text = articleTranslations[language]

  const [form, setForm] = useState(initialForm)

  const [editingId, setEditingId] =
    useState<number | null>(null)

  const [search, setSearch] = useState('')

  const [success, setSuccess] =
    useState<SuccessMessage>('')

  const [error, setError] =
    useState<ErrorMessage>('')

  const [deletingId, setDeletingId] =
    useState<number | null>(null)

  const [statusId, setStatusId] =
    useState<number | null>(null)

  // ==========================================
  // RTK QUERY
  // ==========================================

  const {
    data,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useGetAdminArticlesQuery()

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useGetCategoriesQuery()

  const [createArticle, { isLoading: isCreating }] =
    useCreateArticleMutation()

  const [updateArticle, { isLoading: isUpdating }] =
    useUpdateArticleMutation()

  const [deleteArticle, { isLoading: isDeleting }] =
    useDeleteArticleMutation()

  const articles = data?.articles ?? []

  const categories = categoriesData?.categories ?? []

  const isBusy =
    isCreating ||
    isUpdating ||
    isDeleting ||
    deletingId !== null ||
    statusId !== null

  const publishedCount = articles.filter(
    (article) => article.is_published
  ).length

  const draftCount =
    articles.length - publishedCount

  // ==========================================
  // ÜÇDİLLİ AXTARIŞ
  // ==========================================

  const filteredArticles = articles.filter((article) => {
    const value = search.trim()

    if (!value) return true

    const searchableFields = [
      article.title,
      article.title_en,
      article.title_ru,

      article.summary,
      article.summary_en,
      article.summary_ru,

      article.slug,

      article.category_name,
      article.category_name_en,
      article.category_name_ru,
    ]

    return searchableFields.some((field) => {
      if (!field) return false

      return (
        field
          .toLocaleLowerCase('az')
          .includes(value.toLocaleLowerCase('az')) ||

        field
          .toLowerCase()
          .includes(value.toLowerCase())
      )
    })
  })

  const inputClass =
    'w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-sky-500 disabled:opacity-50'

  // ==========================================
  // FORMUN TƏMİZLƏNMƏSİ
  // ==========================================

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
  }

  // ==========================================
  // MƏQALƏ YARATMAQ VƏ YENİLƏMƏK
  // ==========================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (isBusy) return

    setSuccess('')
    setError('')

    if (
      !form.title.trim() ||
      !form.slug.trim() ||
      !form.summary.trim() ||
      !form.content.trim() ||
      !form.category_id
    ) {
      setError('requiredFields')
      return
    }

    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(
        form.slug.trim()
      )
    ) {
      setError('invalidSlug')
      return
    }

    const payload: CreateArticleRequest = {
      title: form.title.trim(),
      title_en: form.title_en.trim() || null,
      title_ru: form.title_ru.trim() || null,

      slug: form.slug.trim(),

      summary: form.summary.trim(),
      summary_en: form.summary_en.trim() || null,
      summary_ru: form.summary_ru.trim() || null,

      content: form.content.trim(),
      content_en: form.content_en.trim() || null,
      content_ru: form.content_ru.trim() || null,

      category_id: Number(form.category_id),
      image_url: form.image_url.trim() || null,
      is_published: form.is_published,
    }

    try {
      if (editingId !== null) {
        await updateArticle({
          id: editingId,
          ...payload,
        }).unwrap()

        setSuccess('updateSuccess')
      } else {
        await createArticle(payload).unwrap()

        setSuccess('createSuccess')
      }

      resetForm()
    } catch {
      setError('saveError')
    }
  }

  // ==========================================
  // MƏQALƏNİ REDAKTƏ ETMƏK
  // ==========================================

  function handleEdit(article: Article) {
    if (isBusy) return

    setSuccess('')
    setError('')

    setEditingId(article.id)

    setForm({
      title: article.title,
      title_en: article.title_en ?? '',
      title_ru: article.title_ru ?? '',

      slug: article.slug,

      summary: article.summary,
      summary_en: article.summary_en ?? '',
      summary_ru: article.summary_ru ?? '',

      content: article.content,
      content_en: article.content_en ?? '',
      content_ru: article.content_ru ?? '',

      category_id: String(article.category_id),
      image_url: article.image_url || '',
      is_published: article.is_published,
    })

    document
      .getElementById('article-form')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
  }

  // ==========================================
  // MƏQALƏNİ SİLMƏK
  // ==========================================

  async function handleDelete(article: Article) {
    if (isBusy) return

    const articleTitle = localizedText(
      article.title,
      article.title_en,
      article.title_ru,
      language
    )

    const confirmed = window.confirm(
      text.confirmDelete(articleTitle)
    )

    if (!confirmed) return

    setSuccess('')
    setError('')
    setDeletingId(article.id)

    try {
      await deleteArticle(article.id).unwrap()

      setSuccess('deleteSuccess')

      if (editingId === article.id) {
        resetForm()
      }
    } catch {
      setError('deleteError')
    } finally {
      setDeletingId(null)
    }
  }

  // ==========================================
  // MƏQALƏNİ YAYIMLAMAQ VƏ GİZLƏTMƏK
  // ==========================================

  async function handleToggleStatus(article: Article) {
    if (isBusy) return

    setSuccess('')
    setError('')
    setStatusId(article.id)

    try {
      await updateArticle({
        id: article.id,

        title: article.title,
        title_en: article.title_en ?? null,
        title_ru: article.title_ru ?? null,

        slug: article.slug,

        summary: article.summary,
        summary_en: article.summary_en ?? null,
        summary_ru: article.summary_ru ?? null,

        content: article.content,
        content_en: article.content_en ?? null,
        content_ru: article.content_ru ?? null,

        category_id: article.category_id,
        image_url: article.image_url,
        is_published: !article.is_published,
      }).unwrap()

      setSuccess(
        article.is_published
          ? 'hideSuccess'
          : 'publishSuccess'
      )

      if (editingId === article.id) {
        setForm((previous) => ({
          ...previous,
          is_published: !article.is_published,
        }))
      }
    } catch {
      setError('statusError')
    } finally {
      setStatusId(null)
    }
  }

  return (
    <section className="mt-10 text-white">

      {/* BÖLMƏNİN BAŞLIĞI */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <BookOpen className="text-sky-400" />
            {text.title}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            {text.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching || isBusy}
          className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm hover:bg-slate-800 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={isFetching ? 'animate-spin' : ''}
          />

          {text.refresh}
        </button>

      </div>

      {/* MƏQALƏ STATİSTİKASI */}

      <div className="mb-8 grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            {text.allArticles}
          </p>

          <p className="mt-2 text-3xl font-bold text-sky-400">
            {articles.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            {text.published}
          </p>

          <p className="mt-2 text-3xl font-bold text-emerald-400">
            {publishedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            {text.draft}
          </p>

          <p className="mt-2 text-3xl font-bold text-amber-400">
            {draftCount}
          </p>
        </div>

      </div>

      {/* UĞURLU ƏMƏLİYYAT MESAJI */}

      {success && (
        <div
          role="status"
          className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400"
        >
          <CheckCircle2 size={20} />
          {text[success]}
        </div>
      )}

      {/* XƏTA MESAJI */}

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
        >
          <AlertCircle size={20} />
          {text[error]}
        </div>
      )}

      {/* MƏQALƏ FORMU */}

      <form
        id="article-form"
        onSubmit={handleSubmit}
        className="mb-10 scroll-mt-28 rounded-2xl border border-slate-800 bg-slate-900 p-6"
      >

        <div className="mb-6 flex items-center justify-between gap-3">

          <h3 className="flex items-center gap-2 text-xl font-bold">

            {editingId !== null ? (
              <Pencil size={20} className="text-amber-400" />
            ) : (
              <Plus size={22} className="text-sky-400" />
            )}

            {editingId !== null
              ? text.editArticle
              : text.newArticle}

          </h3>

          {editingId !== null && (
            <button
              type="button"
              disabled={isBusy}
              onClick={() => {
                resetForm()
                setError('')
                setSuccess('')
              }}
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white disabled:opacity-50"
            >
              <X size={18} />
              {text.cancel}
            </button>
          )}

        </div>

        <fieldset
          disabled={isBusy}
          className="min-w-0 space-y-6"
        >

          {/* AZƏRBAYCAN DİLİ */}

          <div className="space-y-5 rounded-2xl border border-sky-500/30 bg-sky-500/5 p-5">

            <div className="flex flex-wrap items-center gap-3">

              <span className="rounded-lg bg-sky-500/20 px-3 py-1 text-sm font-bold text-sky-400">
                AZ
              </span>

              <h4 className="font-bold">
                {text.azSection}
              </h4>

              <span className="text-xs text-sky-400">
                {text.required}
              </span>

            </div>

            {/* AZ BAŞLIQ */}

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.articleTitle} *
              </span>

              <input
                required
                lang="az"
                maxLength={200}
                value={form.title}
                onChange={(event) => {
                  const title = event.target.value

                  setForm((previous) => ({
                    ...previous,
                    title,
                    slug:
                      editingId === null
                        ? generateSlug(title)
                        : previous.slug,
                  }))
                }}
                placeholder={articleTranslations.az.titlePlaceholder}
                className={inputClass}
              />

            </label>

            {/* AZ QISA AÇIQLAMA */}

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.summary} *
              </span>

              <textarea
                required
                lang="az"
                rows={3}
                value={form.summary}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    summary: event.target.value,
                  }))
                }
                placeholder={articleTranslations.az.summaryPlaceholder}
                className={inputClass}
              />

            </label>

            {/* AZ TAM MƏTN */}

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.content} *
              </span>

              <textarea
                required
                lang="az"
                rows={10}
                value={form.content}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    content: event.target.value,
                  }))
                }
                placeholder={articleTranslations.az.contentPlaceholder}
                className={inputClass}
              />

            </label>

          </div>

          {/* İNGİLİS VƏ RUS DİLLƏRİ */}

          {translationFields.map((field) => (

            <div
              key={field.language}
              className="space-y-5 rounded-2xl border border-slate-700 bg-slate-950/40 p-5"
            >

              <div className="flex flex-wrap items-center gap-3">

                <span
                  className={`rounded-lg px-3 py-1 text-sm font-bold ${
                    field.language === 'en'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-violet-500/20 text-violet-400'
                  }`}
                >
                  {field.language.toUpperCase()}
                </span>

                <h4 className="font-bold">
                  {text[field.section]}
                </h4>

                <span className="text-xs text-slate-400">
                  {text.optional}
                </span>

              </div>

              {/* TƏRCÜMƏ BAŞLIĞI */}

              <label className="block">

                <span className="mb-2 block text-sm text-slate-300">
                  {text.articleTitle}
                </span>

                <input
                  lang={field.language}
                  maxLength={200}
                  value={form[field.title]}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      [field.title]: event.target.value,
                    }))
                  }
                  placeholder={
                    articleTranslations[field.language]
                      .titlePlaceholder
                  }
                  className={inputClass}
                />

              </label>

              {/* TƏRCÜMƏ QISA AÇIQLAMASI */}

              <label className="block">

                <span className="mb-2 block text-sm text-slate-300">
                  {text.summary}
                </span>

                <textarea
                  lang={field.language}
                  rows={3}
                  value={form[field.summary]}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      [field.summary]: event.target.value,
                    }))
                  }
                  placeholder={
                    articleTranslations[field.language]
                      .summaryPlaceholder
                  }
                  className={inputClass}
                />

              </label>

              {/* TƏRCÜMƏ TAM MƏTNİ */}

              <label className="block">

                <span className="mb-2 block text-sm text-slate-300">
                  {text.content}
                </span>

                <textarea
                  lang={field.language}
                  rows={8}
                  value={form[field.content]}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      [field.content]: event.target.value,
                    }))
                  }
                  placeholder={
                    articleTranslations[field.language]
                      .contentPlaceholder
                  }
                  className={inputClass}
                />

              </label>

            </div>

          ))}

          {/* TƏRCÜMƏ MƏLUMATI */}

          <div className="flex items-start gap-3 rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 text-sm text-sky-300">

            <AlertCircle size={19} className="shrink-0" />

            <p>{text.translationInfo}</p>

          </div>

          {/* ÜMUMİ MƏLUMATLAR */}

          <div className="grid gap-5 md:grid-cols-2">

            {/* SLUG */}

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.slug} *
              </span>

              <input
                required
                maxLength={220}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                value={form.slug}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    slug: event.target.value,
                  }))
                }
                placeholder={text.slugPlaceholder}
                className={inputClass}
              />

            </label>

            {/* KATEQORİYA */}

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.category} *
              </span>

              <select
                required
                disabled={categoriesLoading || categoriesError}
                value={form.category_id}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    category_id: event.target.value,
                  }))
                }
                className={inputClass}
              >

                <option value="">
                  {categoriesLoading
                    ? text.categoriesLoading
                    : text.selectCategory}
                </option>

                {categories.map((category) => (

                  <option
                    key={category.id}
                    value={category.id}
                  >
                    {localizedText(
                      category.name,
                      category.name_en,
                      category.name_ru,
                      language
                    )}
                  </option>

                ))}

              </select>

              {categoriesError && (
                <span className="mt-2 block text-sm text-red-400">
                  {text.categoriesError}
                </span>
              )}

            </label>

            {/* ŞƏKİL URL */}

            <label className="block md:col-span-2">

              <span className="mb-2 block text-sm text-slate-300">
                {text.imageUrl}
              </span>

              <input
                type="url"
                value={form.image_url}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    image_url: event.target.value,
                  }))
                }
                placeholder="https://..."
                className={inputClass}
              />

            </label>

          </div>

          {/* YAYIMLANMA VƏZİYYƏTİ */}

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 p-4">

            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  is_published: event.target.checked,
                }))
              }
              className="h-5 w-5 accent-emerald-500"
            />

            <div>

              <p className="font-semibold">
                {text.publishArticle}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {text.publishDescription}
              </p>

            </div>

          </label>

          {/* FORM DÜYMƏSİ */}

          <button
            type="submit"
            disabled={
              isBusy ||
              categoriesLoading ||
              categoriesError
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {isCreating || isUpdating ? (
              <Loader2
                size={19}
                className="animate-spin"
              />
            ) : editingId !== null ? (
              <Pencil size={18} />
            ) : (
              <Plus size={20} />
            )}

            {isCreating || isUpdating
              ? text.saving
              : editingId !== null
                ? text.saveChanges
                : text.createArticle}

          </button>

        </fieldset>

      </form>

      {/* MƏQALƏLƏRİN SİYAHISI */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <h3 className="mb-5 text-xl font-bold">
          {text.allArticles}
        </h3>

        {/* AXTARIŞ */}

        <div className="relative mb-5">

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
            placeholder={text.searchPlaceholder}
            aria-label={text.searchLabel}
            className={`${inputClass} pl-12`}
          />

        </div>

        {/* LOADING */}

        {isLoading && (
          <div className="flex justify-center py-12">

            <Loader2
              size={32}
              className="animate-spin text-sky-400"
            />

          </div>
        )}

        {/* ERROR */}

        {isError && (
          <div className="rounded-xl bg-red-500/10 p-5 text-red-400">

            {text.loadError}

            <button
              type="button"
              onClick={() => refetch()}
              className="ml-3 underline"
            >
              {text.retry}
            </button>

          </div>
        )}

        {!isLoading && !isError && (

          <>

            <p className="mb-4 text-sm text-slate-400">
              {text.articleCount}: {filteredArticles.length} / {articles.length}
            </p>

            {filteredArticles.length === 0 ? (

              <div className="py-12 text-center text-slate-400">
                {text.noArticles}
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full min-w-[950px] text-left text-sm">

                  <thead className="border-b border-slate-700 text-slate-400">

                    <tr>

                      <th className="p-3">
                        {text.id}
                      </th>

                      <th className="p-3">
                        {text.titleColumn}
                      </th>

                      <th className="p-3">
                        {text.category}
                      </th>

                      <th className="p-3">
                        {text.languages}
                      </th>

                      <th className="p-3">
                        {text.status}
                      </th>

                      <th className="p-3">
                        {text.actions}
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteredArticles.map((article) => {

                      const hasAz = isTranslationComplete(
                        article.title,
                        article.summary,
                        article.content
                      )

                      const hasEn = isTranslationComplete(
                        article.title_en,
                        article.summary_en,
                        article.content_en
                      )

                      const hasRu = isTranslationComplete(
                        article.title_ru,
                        article.summary_ru,
                        article.content_ru
                      )

                      return (

                        <tr
                          key={article.id}
                          className="border-b border-slate-800 hover:bg-slate-800/50"
                        >

                          {/* ID */}

                          <td className="p-3 text-slate-400">
                            {article.id}
                          </td>

                          {/* DİLƏ UYĞUN BAŞLIQ */}

                          <td className="p-3">

                            <p className="font-semibold">

                              {localizedText(
                                article.title,
                                article.title_en,
                                article.title_ru,
                                language
                              )}

                            </p>

                            <p
                              translate="no"
                              className="mt-1 text-xs text-slate-500"
                            >
                              {article.slug}
                            </p>

                          </td>

                          {/* DİLƏ UYĞUN KATEQORİYA */}

                          <td className="p-3 text-slate-300">

                            {localizedText(
                              article.category_name,
                              article.category_name_en,
                              article.category_name_ru,
                              language
                            )}

                          </td>

                          {/* DİL GÖSTƏRİCİLƏRİ */}

                          <td className="p-3">

                            <div className="flex flex-wrap gap-1">

                              <span
                                className={`rounded-md px-2 py-1 text-xs font-bold ${
                                  hasAz
                                    ? 'bg-sky-500/15 text-sky-400'
                                    : 'bg-slate-800 text-slate-500'
                                }`}
                              >
                                AZ
                              </span>

                              <span
                                className={`rounded-md px-2 py-1 text-xs font-bold ${
                                  hasEn
                                    ? 'bg-emerald-500/15 text-emerald-400'
                                    : 'bg-slate-800 text-slate-500'
                                }`}
                              >
                                EN
                              </span>

                              <span
                                className={`rounded-md px-2 py-1 text-xs font-bold ${
                                  hasRu
                                    ? 'bg-violet-500/15 text-violet-400'
                                    : 'bg-slate-800 text-slate-500'
                                }`}
                              >
                                RU
                              </span>

                            </div>

                          </td>

                          {/* STATUS */}

                          <td className="p-3">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                article.is_published
                                  ? 'bg-emerald-500/10 text-emerald-400'
                                  : 'bg-amber-500/10 text-amber-400'
                              }`}
                            >

                              {article.is_published
                                ? text.publishedStatus
                                : text.draft}

                            </span>

                          </td>

                          {/* ƏMƏLİYYATLAR */}

                          <td className="p-3">

                            <div className="flex flex-wrap gap-2">

                              {/* REDAKTƏ */}

                              <button
                                type="button"
                                disabled={isBusy || isFetching}
                                onClick={() => handleEdit(article)}
                                className="flex items-center gap-1 rounded-lg bg-sky-500/10 px-3 py-2 text-sky-400 hover:bg-sky-500/20 disabled:opacity-50"
                              >

                                <Pencil size={15} />

                                {text.edit}

                              </button>

                              {/* YAYIMLA / GİZLƏT */}

                              <button
                                type="button"
                                disabled={isBusy || isFetching}
                                onClick={() =>
                                  handleToggleStatus(article)
                                }
                                className="flex items-center gap-1 rounded-lg bg-amber-500/10 px-3 py-2 text-amber-400 hover:bg-amber-500/20 disabled:opacity-50"
                              >

                                {statusId === article.id ? (

                                  <Loader2
                                    size={15}
                                    className="animate-spin"
                                  />

                                ) : article.is_published ? (

                                  <EyeOff size={15} />

                                ) : (

                                  <Eye size={15} />

                                )}

                                {article.is_published
                                  ? text.hide
                                  : text.publish}

                              </button>

                              {/* SİL */}

                              <button
                                type="button"
                                disabled={isBusy || isFetching}
                                onClick={() =>
                                  handleDelete(article)
                                }
                                className="flex items-center gap-1 rounded-lg bg-red-500/10 px-3 py-2 text-red-400 hover:bg-red-500/20 disabled:opacity-50"
                              >

                                {deletingId === article.id ? (

                                  <Loader2
                                    size={15}
                                    className="animate-spin"
                                  />

                                ) : (

                                  <Trash2 size={15} />

                                )}

                                {deletingId === article.id
                                  ? text.deleting
                                  : text.delete}

                              </button>

                            </div>

                          </td>

                        </tr>

                      )

                    })}

                  </tbody>

                </table>

              </div>

            )}

          </>

        )}

      </div>

    </section>
  )
}

export default AdminArticles