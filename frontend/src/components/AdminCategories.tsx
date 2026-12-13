import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Layers,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react'

import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from '../services/api'

import type { Category } from '../services/api'

// ==========================================
// ÜÇDİLLİ TƏRCÜMƏLƏR
// ==========================================

const categoryTranslations = {
  az: {
    title: 'Kateqoriyaların idarə olunması',
    subtitle: 'Bilik kateqoriyalarını üç dildə yarat, yenilə və sil.',
    refresh: 'Yenilə',

    editCategory: 'Kateqoriyanı redaktə et',
    newCategory: 'Yeni kateqoriya yarat',

    name: 'Kateqoriyanın adı',
    namePlaceholder: 'Məsələn: Riyaziyyat',

    slug: 'Slug — URL adı',
    slugPlaceholder: 'riyaziyyat',

    description: 'Kateqoriyanın açıqlaması',
    descriptionPlaceholder: 'Kateqoriya haqqında qısa məlumat...',

    azerbaijani: 'Azərbaycan dili',
    english: 'İngilis dili',
    russian: 'Rus dili',

    translationHint:
      'Tərcümə sahələri boş saxlanılarsa, Azərbaycan dilindəki məlumat göstəriləcək.',

    saving: 'Saxlanılır...',
    saveChanges: 'Dəyişiklikləri saxla',
    create: 'Kateqoriya yarat',
    cancel: 'Ləğv et',

    loading: 'Kateqoriyalar yüklənir...',
    loadError: 'Kateqoriyalar yüklənərkən xəta baş verdi.',

    id: 'ID',
    category: 'Kateqoriya',
    slugColumn: 'Slug',
    descriptionColumn: 'Açıqlama',
    actions: 'Əməliyyatlar',

    empty: 'Hələ kateqoriya əlavə edilməyib.',

    edit: 'Redaktə et',
    deleting: 'Silinir...',
    delete: 'Sil',

    total: 'Ümumi kateqoriya sayı',

    requiredFields:
      'Azərbaycan dilində kateqoriya adı və slug mütləq yazılmalıdır.',

    invalidSlug:
      'Slug yalnız kiçik latın hərfləri, rəqəmlər və defislərdən ibarət olmalıdır.',

    createSuccess: 'Kateqoriya uğurla yaradıldı.',
    updateSuccess: 'Kateqoriya uğurla yeniləndi.',
    deleteSuccess: 'Kateqoriya uğurla silindi.',

    saveError: 'Kateqoriya saxlanılarkən xəta baş verdi.',
    deleteError: 'Kateqoriya silinərkən xəta baş verdi.',

    confirmDelete: (name: string) =>
      `"${name}" kateqoriyasını silmək istəyirsiniz?\n\nDiqqət! Bu əməliyyat geri qaytarıla bilməz.`,
  },

  en: {
    title: 'Category management',
    subtitle: 'Create, update and delete knowledge categories in three languages.',
    refresh: 'Refresh',

    editCategory: 'Edit category',
    newCategory: 'Create a new category',

    name: 'Category name',
    namePlaceholder: 'For example: Mathematics',

    slug: 'Slug — URL name',
    slugPlaceholder: 'mathematics',

    description: 'Category description',
    descriptionPlaceholder: 'A short description of the category...',

    azerbaijani: 'Azerbaijani',
    english: 'English',
    russian: 'Russian',

    translationHint:
      'If translation fields are empty, the original Azerbaijani content will be displayed.',

    saving: 'Saving...',
    saveChanges: 'Save changes',
    create: 'Create category',
    cancel: 'Cancel',

    loading: 'Loading categories...',
    loadError: 'An error occurred while loading categories.',

    id: 'ID',
    category: 'Category',
    slugColumn: 'Slug',
    descriptionColumn: 'Description',
    actions: 'Actions',

    empty: 'No categories have been added yet.',

    edit: 'Edit',
    deleting: 'Deleting...',
    delete: 'Delete',

    total: 'Total categories',

    requiredFields:
      'The Azerbaijani category name and slug are required.',

    invalidSlug:
      'The slug must contain only lowercase Latin letters, numbers and hyphens.',

    createSuccess: 'Category created successfully.',
    updateSuccess: 'Category updated successfully.',
    deleteSuccess: 'Category deleted successfully.',

    saveError: 'An error occurred while saving the category.',
    deleteError: 'An error occurred while deleting the category.',

    confirmDelete: (name: string) =>
      `Do you want to delete the "${name}" category?\n\nWarning! This action cannot be undone.`,
  },

  ru: {
    title: 'Управление категориями',
    subtitle: 'Создавайте, обновляйте и удаляйте категории знаний на трёх языках.',
    refresh: 'Обновить',

    editCategory: 'Редактировать категорию',
    newCategory: 'Создать новую категорию',

    name: 'Название категории',
    namePlaceholder: 'Например: Математика',

    slug: 'Slug — название URL',
    slugPlaceholder: 'matematika',

    description: 'Описание категории',
    descriptionPlaceholder: 'Краткое описание категории...',

    azerbaijani: 'Азербайджанский язык',
    english: 'Английский язык',
    russian: 'Русский язык',

    translationHint:
      'Если поля перевода не заполнены, будет отображаться оригинальный текст на азербайджанском языке.',

    saving: 'Сохранение...',
    saveChanges: 'Сохранить изменения',
    create: 'Создать категорию',
    cancel: 'Отмена',

    loading: 'Загрузка категорий...',
    loadError: 'Произошла ошибка при загрузке категорий.',

    id: 'ID',
    category: 'Категория',
    slugColumn: 'Slug',
    descriptionColumn: 'Описание',
    actions: 'Действия',

    empty: 'Категории пока не добавлены.',

    edit: 'Редактировать',
    deleting: 'Удаление...',
    delete: 'Удалить',

    total: 'Всего категорий',

    requiredFields:
      'Название категории на азербайджанском языке и slug обязательны.',

    invalidSlug:
      'Slug должен содержать только строчные латинские буквы, цифры и дефисы.',

    createSuccess: 'Категория успешно создана.',
    updateSuccess: 'Категория успешно обновлена.',
    deleteSuccess: 'Категория успешно удалена.',

    saveError: 'Произошла ошибка при сохранении категории.',
    deleteError: 'Произошла ошибка при удалении категории.',

    confirmDelete: (name: string) =>
      `Вы хотите удалить категорию «${name}»?\n\nВнимание! Это действие нельзя отменить.`,
  },
}

type SuccessMessage =
  | ''
  | 'createSuccess'
  | 'updateSuccess'
  | 'deleteSuccess'

type ErrorMessage =
  | ''
  | 'requiredFields'
  | 'invalidSlug'
  | 'saveError'
  | 'deleteError'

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
    .toLowerCase()
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(
      /[а-яё]/g,
      (letter) => russianLetters[letter] ?? letter
    )
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// ==========================================
// FORMUN İLKİN VƏZİYYƏTİ
// ==========================================

const initialForm = {
  name: '',
  name_en: '',
  name_ru: '',
  slug: '',
  description: '',
  description_en: '',
  description_ru: '',
}

const inputClassName =
  'w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none transition focus:border-emerald-400 disabled:opacity-50'

const textareaClassName =
  'w-full resize-y rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none transition focus:border-emerald-400 disabled:opacity-50'

// ==========================================
// ADMIN CATEGORIES COMPONENT
// ==========================================

function AdminCategories() {
  const { i18n } = useTranslation()

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    'az'
  ).split('-')[0].toLowerCase()

  const language =
    currentLanguage === 'en'
      ? 'en'
      : currentLanguage === 'ru'
        ? 'ru'
        : 'az'

  const text = categoryTranslations[language]

  const [form, setForm] = useState(initialForm)

  const [editingId, setEditingId] =
    useState<number | null>(null)

  const [deletingId, setDeletingId] =
    useState<number | null>(null)

  const [successMessage, setSuccessMessage] =
    useState<SuccessMessage>('')

  const [errorMessage, setErrorMessage] =
    useState<ErrorMessage>('')

  // ==========================================
  // RTK QUERY
  // ==========================================

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCategoriesQuery()

  const [createCategory, { isLoading: creating }] =
    useCreateCategoryMutation()

  const [updateCategory, { isLoading: updating }] =
    useUpdateCategoryMutation()

  const [deleteCategory, { isLoading: deleting }] =
    useDeleteCategoryMutation()

  const categories = data?.categories ?? []

  const operationInProgress =
    creating ||
    updating ||
    deleting ||
    deletingId !== null

  // ==========================================
  // DİLƏ UYĞUN MƏLUMAT
  // ==========================================

  function localizedText(
    az: string | null,
    en?: string | null,
    ru?: string | null
  ) {
    if (language === 'en') {
      return en?.trim() || az || ''
    }

    if (language === 'ru') {
      return ru?.trim() || az || ''
    }

    return az || ''
  }

  // ==========================================
  // FORM SAHƏLƏRİNİN İDARƏ EDİLMƏSİ
  // ==========================================

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  function handleNameChange(value: string) {
    setForm((previous) => ({
      ...previous,
      name: value,
      slug:
        editingId === null
          ? generateSlug(value).slice(0, 120).replace(/-+$/, '')
          : previous.slug,
    }))
  }

  // ==========================================
  // FORMUN TƏMİZLƏNMƏSİ
  // ==========================================

  const resetForm = () => {
    setForm(initialForm)
    setEditingId(null)
  }

  // ==========================================
  // KATEQORİYA YARATMAQ VƏ YENİLƏMƏK
  // ==========================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    if (operationInProgress) return

    setSuccessMessage('')
    setErrorMessage('')

    if (!form.name.trim() || !form.slug.trim()) {
      setErrorMessage('requiredFields')
      return
    }

    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(
        form.slug.trim()
      )
    ) {
      setErrorMessage('invalidSlug')
      return
    }

    try {
      const categoryData = {
        name: form.name.trim(),
        name_en: form.name_en.trim() || null,
        name_ru: form.name_ru.trim() || null,

        slug: form.slug.trim(),

        description: form.description.trim(),
        description_en:
          form.description_en.trim() || null,
        description_ru:
          form.description_ru.trim() || null,
      }

      if (editingId !== null) {
        await updateCategory({
          id: editingId,
          ...categoryData,
        }).unwrap()

        setSuccessMessage('updateSuccess')
      } else {
        await createCategory(categoryData).unwrap()

        setSuccessMessage('createSuccess')
      }

      resetForm()
    } catch {
      setErrorMessage('saveError')
    }
  }

  // ==========================================
  // REDAKTƏ REJİMİ
  // ==========================================

  const handleEdit = (category: Category) => {
    if (operationInProgress) return

    setEditingId(category.id)

    setForm({
      name: category.name,
      name_en: category.name_en ?? '',
      name_ru: category.name_ru ?? '',

      slug: category.slug,

      description: category.description ?? '',
      description_en: category.description_en ?? '',
      description_ru: category.description_ru ?? '',
    })

    setSuccessMessage('')
    setErrorMessage('')
  }

  // ==========================================
  // KATEQORİYANIN SİLİNMƏSİ
  // ==========================================

  const handleDelete = async (category: Category) => {
    if (operationInProgress) return

    const confirmed = window.confirm(
      text.confirmDelete(
        localizedText(
          category.name,
          category.name_en,
          category.name_ru
        )
      )
    )

    if (!confirmed) return

    setSuccessMessage('')
    setErrorMessage('')
    setDeletingId(category.id)

    try {
      await deleteCategory(category.id).unwrap()

      setSuccessMessage('deleteSuccess')

      if (editingId === category.id) {
        resetForm()
      }
    } catch {
      setErrorMessage('deleteError')
    } finally {
      setDeletingId(null)
    }
  }

  // ==========================================
  // İSTİFADƏÇİ İNTERFEYSİ
  // ==========================================

  return (
    <section className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

      {/* BAŞLIQ */}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 p-6">

        <div>

          <div className="flex items-center gap-3">

            <Layers className="text-emerald-400" />

            <h2 className="text-xl font-bold">
              {text.title}
            </h2>

          </div>

          <p className="mt-2 text-sm text-slate-400">
            {text.subtitle}
          </p>

        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching || operationInProgress}
          className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm transition hover:border-emerald-400 hover:text-emerald-400 disabled:opacity-50"
        >

          <RefreshCw
            size={17}
            className={isFetching ? 'animate-spin' : ''}
          />

          {text.refresh}

        </button>

      </div>

      {/* UĞUR MESAJI */}

      {successMessage && (
        <div
          role="status"
          className="m-6 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400"
        >

          <CheckCircle2 size={22} />

          {text[successMessage]}

        </div>
      )}

      {/* XƏTA MESAJI */}

      {errorMessage && (
        <div
          role="alert"
          className="m-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
        >

          <AlertCircle size={22} />

          {text[errorMessage]}

        </div>
      )}

      {/* KATEQORİYA FORMU */}

      <form
        onSubmit={handleSubmit}
        className="m-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-6"
      >

        <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold">

          {editingId !== null ? (
            <Pencil size={20} className="text-sky-400" />
          ) : (
            <Plus size={20} className="text-emerald-400" />
          )}

          {editingId !== null
            ? text.editCategory
            : text.newCategory}

        </h3>

        {/* AZƏRBAYCAN DİLİ */}

        <div className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">

          <h4 className="mb-5 font-semibold text-emerald-400">
            🇦🇿 AZ — {text.azerbaijani}
          </h4>

          <div className="grid gap-5 md:grid-cols-2">

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.name} (AZ) *
              </span>

              <input
                type="text"
                lang="az"
                value={form.name}
                onChange={(event) =>
                  handleNameChange(event.target.value)
                }
                placeholder="Riyaziyyat"
                maxLength={100}
                required
                disabled={operationInProgress}
                className={inputClassName}
              />

            </label>

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.slug} *
              </span>

              <input
                type="text"
                value={form.slug}
                onChange={(event) =>
                  updateField(
                    'slug',
                    generateSlug(event.target.value)
                      .slice(0, 120)
                      .replace(/-+$/, '')
                  )
                }
                placeholder="riyaziyyat"
                maxLength={120}
                required
                disabled={operationInProgress}
                className={inputClassName}
              />

            </label>

          </div>

          <label className="mt-5 block">

            <span className="mb-2 block text-sm text-slate-300">
              {text.description} (AZ)
            </span>

            <textarea
              lang="az"
              value={form.description}
              onChange={(event) =>
                updateField(
                  'description',
                  event.target.value
                )
              }
              placeholder="Kateqoriya haqqında qısa məlumat..."
              rows={3}
              disabled={operationInProgress}
              className={textareaClassName}
            />

          </label>

        </div>

        {/* İNGİLİS VƏ RUS DİLLƏRİ */}

        <div className="grid gap-6 lg:grid-cols-2">

          {/* İNGİLİS DİLİ */}

          <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-5">

            <h4 className="mb-5 font-semibold text-sky-400">
              🇬🇧 EN — {text.english}
            </h4>

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.name} (EN)
              </span>

              <input
                type="text"
                lang="en"
                value={form.name_en}
                onChange={(event) =>
                  updateField(
                    'name_en',
                    event.target.value
                  )
                }
                placeholder="Mathematics"
                maxLength={100}
                disabled={operationInProgress}
                className={inputClassName}
              />

            </label>

            <label className="mt-5 block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.description} (EN)
              </span>

              <textarea
                lang="en"
                value={form.description_en}
                onChange={(event) =>
                  updateField(
                    'description_en',
                    event.target.value
                  )
                }
                placeholder="A short description of the category..."
                rows={3}
                disabled={operationInProgress}
                className={textareaClassName}
              />

            </label>

          </div>

          {/* RUS DİLİ */}

          <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-5">

            <h4 className="mb-5 font-semibold text-violet-400">
              🇷🇺 RU — {text.russian}
            </h4>

            <label className="block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.name} (RU)
              </span>

              <input
                type="text"
                lang="ru"
                value={form.name_ru}
                onChange={(event) =>
                  updateField(
                    'name_ru',
                    event.target.value
                  )
                }
                placeholder="Математика"
                maxLength={100}
                disabled={operationInProgress}
                className={inputClassName}
              />

            </label>

            <label className="mt-5 block">

              <span className="mb-2 block text-sm text-slate-300">
                {text.description} (RU)
              </span>

              <textarea
                lang="ru"
                value={form.description_ru}
                onChange={(event) =>
                  updateField(
                    'description_ru',
                    event.target.value
                  )
                }
                placeholder="Краткое описание категории..."
                rows={3}
                disabled={operationInProgress}
                className={textareaClassName}
              />

            </label>

          </div>

        </div>

        {/* TƏRCÜMƏ HAQQINDA MƏLUMAT */}

        <p className="mt-5 text-sm leading-relaxed text-slate-400">
          {text.translationHint}
        </p>

        {/* FORM DÜYMƏLƏRİ */}

        <div className="mt-6 flex flex-wrap gap-3">

          <button
            type="submit"
            disabled={operationInProgress}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
          >

            {creating || updating ? (
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
            ) : editingId !== null ? (
              <Pencil size={18} />
            ) : (
              <Plus size={18} />
            )}

            {creating || updating
              ? text.saving
              : editingId !== null
                ? text.saveChanges
                : text.create}

          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={() => {
                resetForm()
                setErrorMessage('')
                setSuccessMessage('')
              }}
              disabled={operationInProgress}
              className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
            >

              <X size={18} />

              {text.cancel}

            </button>
          )}

        </div>

      </form>

      {/* KATEQORİYALARIN SİYAHISI */}

      {isLoading ? (

        <div className="flex items-center justify-center gap-3 p-12 text-emerald-400">

          <LoaderCircle className="animate-spin" />

          {text.loading}

        </div>

      ) : isError ? (

        <div className="flex items-center justify-center gap-3 p-12 text-red-400">

          <AlertCircle />

          {text.loadError}

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-slate-950/60 text-sm text-slate-400">

              <tr>

                <th className="px-6 py-4">
                  {text.id}
                </th>

                <th className="px-6 py-4">
                  {text.category}
                </th>

                <th className="px-6 py-4">
                  {text.slugColumn}
                </th>

                <th className="px-6 py-4">
                  {text.descriptionColumn}
                </th>

                <th className="px-6 py-4">
                  {text.actions}
                </th>

              </tr>

            </thead>

            <tbody>

              {categories.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="p-12 text-center text-slate-400"
                  >

                    {text.empty}

                  </td>

                </tr>

              ) : (

                categories.map((category) => (

                  <tr
                    key={category.id}
                    className="border-t border-slate-800 transition hover:bg-slate-800/50"
                  >

                    <td className="px-6 py-5 text-slate-400">
                      #{category.id}
                    </td>

                    {/* DİLƏ UYĞUN KATEQORİYA ADI */}

                    <td className="px-6 py-5">

                      <div className="font-semibold text-white">

                        {localizedText(
                          category.name,
                          category.name_en,
                          category.name_ru
                        )}

                      </div>

                      {/* TƏRCÜMƏ VƏZİYYƏTİ */}

                      <div className="mt-2 flex flex-wrap gap-1">

                        <span className="rounded bg-emerald-500/10 px-2 py-1 text-xs text-emerald-400">
                          AZ
                        </span>

                        <span
                          className={`rounded px-2 py-1 text-xs ${
                            category.name_en?.trim() &&
                            category.description_en?.trim()
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-slate-800 text-slate-500'
                          }`}
                        >
                          EN
                        </span>

                        <span
                          className={`rounded px-2 py-1 text-xs ${
                            category.name_ru?.trim() &&
                            category.description_ru?.trim()
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-slate-800 text-slate-500'
                          }`}
                        >
                          RU
                        </span>

                      </div>

                    </td>

                    {/* SLUG */}

                    <td
                      translate="no"
                      className="px-6 py-5 text-sm text-emerald-400"
                    >
                      {category.slug}
                    </td>

                    {/* DİLƏ UYĞUN AÇIQLAMA */}

                    <td className="max-w-xs break-words px-6 py-5 text-sm text-slate-400">

                      {localizedText(
                        category.description,
                        category.description_en,
                        category.description_ru
                      ) || '—'}

                    </td>

                    {/* ƏMƏLİYYATLAR */}

                    <td className="px-6 py-5">

                      <div className="flex flex-wrap gap-2">

                        {/* REDAKTƏ ET */}

                        <button
                          type="button"
                          onClick={() => handleEdit(category)}
                          disabled={
                            operationInProgress || isFetching
                          }
                          className="flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-400 transition hover:bg-sky-500/20 disabled:opacity-50"
                        >

                          <Pencil size={15} />

                          {text.edit}

                        </button>

                        {/* SİL */}

                        <button
                          type="button"
                          onClick={() => handleDelete(category)}
                          disabled={
                            operationInProgress || isFetching
                          }
                          className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                        >

                          {deletingId === category.id ? (
                            <LoaderCircle
                              size={15}
                              className="animate-spin"
                            />
                          ) : (
                            <Trash2 size={15} />
                          )}

                          {deletingId === category.id
                            ? text.deleting
                            : text.delete}

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      )}

      {!isLoading && !isError && (
        <div className="border-t border-slate-800 p-5 text-sm text-slate-400">

          {text.total}: {categories.length}

        </div>
      )}

    </section>
  )
}

export default AdminCategories