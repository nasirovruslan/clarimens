import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Layers,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
  CheckCircle2,
  Loader2,
} from 'lucide-react'

import ConfirmDelete from './ConfirmDelete'

import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from '../services/api'

import type { Category } from '../services/api'

const translations = {
  az: {
    title: 'Kateqoriyaların idarə olunması',
    subtitle: 'Kateqoriyaları yarat, redaktə et və sil.',
    create: 'Yeni kateqoriya yarat',
    edit: 'Redaktə et',
    delete: 'Sil',
    refresh: 'Yenilə',
    name: 'Kateqoriyanın adı',
    slug: 'Slug — URL adı',
    description: 'Açıqlama',
    actions: 'Əməliyyatlar',
    save: 'Yadda saxla',
    saving: 'Saxlanılır...',
    cancel: 'Ləğv et',
    created: 'Kateqoriya uğurla yaradıldı.',
    updated: 'Kateqoriya uğurla yeniləndi.',
    deleted: 'Kateqoriya uğurla silindi.',
    error: 'Əməliyyat zamanı xəta baş verdi.',
    blocked: 'Bu kateqoriyaya bağlı məlumatlar mövcuddur.',
    invalidSlug: 'Slug yalnız kiçik latın hərfləri, rəqəm və defisdən ibarət ola bilər.',
    required: 'Azərbaycan dilində adı və slug yazın.',
    loading: 'Kateqoriyalar yüklənir...',
    empty: 'Kateqoriya tapılmadı.',
    total: 'Ümumi kateqoriya sayı',
    more: 'Ətraflı oxu',
  },

  en: {
    title: 'Category management',
    subtitle: 'Create, edit and delete categories.',
    create: 'Create new category',
    edit: 'Edit',
    delete: 'Delete',
    refresh: 'Refresh',
    name: 'Category name',
    slug: 'Slug — URL name',
    description: 'Description',
    actions: 'Actions',
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    created: 'Category created successfully.',
    updated: 'Category updated successfully.',
    deleted: 'Category deleted successfully.',
    error: 'An error occurred.',
    blocked: 'Related content exists in this category.',
    invalidSlug: 'Use lowercase Latin letters, numbers and hyphens.',
    required: 'Enter the Azerbaijani name and slug.',
    loading: 'Loading categories...',
    empty: 'No categories found.',
    total: 'Total categories',
    more: 'Read more',
  },

  ru: {
    title: 'Управление категориями',
    subtitle: 'Создавайте, редактируйте и удаляйте категории.',
    create: 'Создать категорию',
    edit: 'Редактировать',
    delete: 'Удалить',
    refresh: 'Обновить',
    name: 'Название категории',
    slug: 'Slug — название URL',
    description: 'Описание',
    actions: 'Действия',
    save: 'Сохранить',
    saving: 'Сохранение...',
    cancel: 'Отмена',
    created: 'Категория успешно создана.',
    updated: 'Категория успешно обновлена.',
    deleted: 'Категория успешно удалена.',
    error: 'Произошла ошибка.',
    blocked: 'В категории есть связанные материалы.',
    invalidSlug: 'Используйте латинские буквы, цифры и дефисы.',
    required: 'Введите название на азербайджанском языке и slug.',
    loading: 'Загрузка категорий...',
    empty: 'Категории не найдены.',
    total: 'Всего категорий',
    more: 'Подробнее',
  },
}

const initialForm = {
  name: '',
  name_en: '',
  name_ru: '',
  slug: '',
  description: '',
  description_en: '',
  description_ru: '',
}

const languages = ['az', 'en', 'ru'] as const

function generateSlug(value: string) {
  return value
    .toLocaleLowerCase('az')
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
    .replace(/-+$/g, '')
}

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-400'

function AdminCategories() {
  const { i18n } = useTranslation()

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    'az'
  ).split('-')[0]

  const language =
    currentLanguage === 'en'
      ? 'en'
      : currentLanguage === 'ru'
        ? 'ru'
        : 'az'

  const text = translations[language]

  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editorOpen, setEditorOpen] = useState(false)

  const [formLanguage, setFormLanguage] =
    useState<'az' | 'en' | 'ru'>('az')

  const [pendingDelete, setPendingDelete] =
    useState<Category | null>(null)

  const [highlightedId, setHighlightedId] =
    useState<number | null>(null)

  const [returnSlug, setReturnSlug] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const editorRef = useRef<HTMLDialogElement>(null)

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
  const busy = creating || updating || deleting

  function localized(
    az?: string | null,
    en?: string | null,
    ru?: string | null,
  ) {
    return language === 'en'
      ? en?.trim() || az || ''
      : language === 'ru'
        ? ru?.trim() || az || ''
        : az || ''
  }

  useEffect(() => {
    const dialog = editorRef.current

    if (!dialog) return

    if (editorOpen && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    }

    if (!editorOpen && dialog.open) {
      dialog.close()
    }
  }, [editorOpen])

  useEffect(() => {
    if (!returnSlug || editorOpen || isFetching) return

    const category = data?.categories?.find(
      (item) => item.slug === returnSlug
    )

    if (!category) return

    const frame = requestAnimationFrame(() => {
      setHighlightedId(category.id)

      document
        .getElementById(`admin-category-${category.id}`)
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })

      setReturnSlug('')
    })

    return () => cancelAnimationFrame(frame)
  }, [data, editorOpen, isFetching, returnSlug])

  useEffect(() => {
    if (!success) return

    const timer = setTimeout(() => {
      setSuccess('')
    }, 4500)

    return () => clearTimeout(timer)
  }, [success])

  function openNew() {
    setForm(initialForm)
    setEditingId(null)
    setFormLanguage('az')
    setError('')
    setSuccess('')
    setEditorOpen(true)
  }

  function openEdit(category: Category) {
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

    setFormLanguage('az')
    setError('')
    setSuccess('')
    setEditorOpen(true)
  }

  function closeEditor() {
    if (busy) return

    setEditorOpen(false)
    setError('')
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (busy) return

    setError('')
    setSuccess('')

    if (!form.name.trim() || !form.slug.trim()) {
      setFormLanguage('az')
      setError(text.required)
      return
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
      setFormLanguage('az')
      setError(text.invalidSlug)
      return
    }

    const payload = {
      name: form.name.trim(),
      name_en: form.name_en.trim() || null,
      name_ru: form.name_ru.trim() || null,
      slug: form.slug.trim(),
      description: form.description.trim(),
      description_en: form.description_en.trim() || null,
      description_ru: form.description_ru.trim() || null,
    }

    try {
      if (editingId !== null) {
        await updateCategory({
          id: editingId,
          ...payload,
        }).unwrap()

        setSuccess(text.updated)
      } else {
        await createCategory(payload).unwrap()
        setSuccess(text.created)
      }

      setEditorOpen(false)
      await refetch()
      setReturnSlug(payload.slug)
    } catch {
      setError(text.error)
    }
  }

  async function handleConfirmDelete() {
    if (!pendingDelete || busy) return

    setError('')
    setSuccess('')

    try {
      await deleteCategory(pendingDelete.id).unwrap()

      setSuccess(text.deleted)
      setPendingDelete(null)

      void refetch()
    } catch (err: unknown) {
      setPendingDelete(null)

      if (
        typeof err === 'object' &&
        err !== null &&
        'status' in err &&
        err.status === 409
      ) {
        setError(text.blocked)
      } else {
        setError(text.error)
      }
    }
  }

  const nameField =
    formLanguage === 'az'
      ? 'name'
      : formLanguage === 'en'
        ? 'name_en'
        : 'name_ru'

  const descriptionField =
    formLanguage === 'az'
      ? 'description'
      : formLanguage === 'en'
        ? 'description_en'
        : 'description_ru'

  return (
    <section className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-white">

      <div className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <Layers className="text-emerald-400" />
            {text.title}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            {text.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openNew}
            disabled={busy}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <Plus size={19} />
            {text.create}
          </button>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={busy || isFetching}
            className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3"
          >
            <RefreshCw
              size={17}
              className={isFetching ? 'animate-spin' : ''}
            />
            {text.refresh}
          </button>
        </div>
      </div>

      {success && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-slate-900 p-4 text-emerald-400 shadow-xl"
        >
          <CheckCircle2 size={22} />
          {success}
        </div>
      )}

      {error && !editorOpen && (
        <div
          role="alert"
          className="m-6 flex items-center justify-between rounded-xl bg-red-500/10 p-4 text-red-400"
        >
          {error}

          <button
            type="button"
            onClick={() => setError('')}
            aria-label={text.cancel}
          >
            <X size={20} />
          </button>
        </div>
      )}

      {isLoading && (
        <div className="p-12 text-center text-slate-400">
          <Loader2 className="mx-auto mb-3 animate-spin" />
          {text.loading}
        </div>
      )}

      {isError && (
        <p className="p-6 text-red-400">
          {text.error}
        </p>
      )}

      {!isLoading && !isError && categories.length === 0 && (
        <p className="p-10 text-center text-slate-400">
          {text.empty}
        </p>
      )}

      {categories.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-950 text-sm text-slate-400">
              <tr>
                <th className="p-5">ID</th>
                <th className="p-5">{text.name}</th>
                <th className="p-5">Slug</th>
                <th className="p-5">{text.description}</th>
                <th className="p-5">{text.actions}</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((category) => {
                const description = localized(
                  category.description,
                  category.description_en,
                  category.description_ru,
                )

                return (
                  <tr
                    key={category.id}
                    id={`admin-category-${category.id}`}
                    className={`border-t border-slate-800 transition ${
                      highlightedId === category.id
                        ? 'bg-emerald-500/15 ring-1 ring-inset ring-emerald-400'
                        : 'hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="p-5 text-slate-400">
                      #{category.id}
                    </td>

                    <td className="p-5">
                      <p className="font-bold">
                        {localized(
                          category.name,
                          category.name_en,
                          category.name_ru,
                        )}
                      </p>

                      <div className="mt-2 flex gap-2 text-xs">
                        <span className="text-emerald-400">
                          AZ
                        </span>

                        <span className={
                          category.name_en && category.description_en
                            ? 'text-emerald-400'
                            : 'text-slate-500'
                        }>
                          EN
                        </span>

                        <span className={
                          category.name_ru && category.description_ru
                            ? 'text-emerald-400'
                            : 'text-slate-500'
                        }>
                          RU
                        </span>
                      </div>
                    </td>

                    <td className="p-5 text-emerald-400">
                      {category.slug}
                    </td>

                    <td className="max-w-sm p-5 text-sm text-slate-400">
                      <p className="line-clamp-3 whitespace-pre-wrap">
                        {description || '—'}
                      </p>

                      {description.length > 180 && (
                        <details className="mt-2">
                          <summary className="cursor-pointer text-emerald-400">
                            {text.more}
                          </summary>

                          <p className="mt-3 whitespace-pre-wrap leading-relaxed">
                            {description}
                          </p>
                        </details>
                      )}
                    </td>

                    <td className="p-5">
                      <div className="flex flex-wrap gap-2">

                        <button
                          type="button"
                          onClick={() => openEdit(category)}
                          disabled={busy}
                          className="flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-sky-400"
                        >
                          <Pencil size={16} />
                          {text.edit}
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingDelete(category)}
                          disabled={busy}
                          className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-400"
                        >
                          <Trash2 size={16} />
                          {text.delete}
                        </button>

                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <p className="border-t border-slate-800 p-5 text-sm text-slate-400">
            {text.total}: {categories.length}
          </p>
        </div>
      )}

      <dialog
        ref={editorRef}
        onCancel={(event) => {
          event.preventDefault()
          closeEditor()
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[95%] max-w-4xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl backdrop:bg-black/75"
      >
        <div className="mb-6 flex items-center justify-between border-b border-slate-700 pb-5">

          <h2 className="text-2xl font-bold text-emerald-400">
            {editingId !== null ? text.edit : text.create}
          </h2>

          <button
            type="button"
            onClick={closeEditor}
            disabled={busy}
          >
            <X size={24} />
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-xl bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        <div className="mb-6 flex gap-3">
          {languages.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFormLanguage(item)}
              className={`rounded-xl px-6 py-3 font-bold ${
                formLanguage === item
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        <form onSubmit={handleSave} className="space-y-5">

          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">
              {text.name}
            </span>

            <input
              value={form[nameField]}
              maxLength={100}
              className={inputClass}
              onChange={(event) => {
                const value = event.target.value

                setForm((previous) => ({
                  ...previous,
                  [nameField]: value,
                  slug:
                    nameField === 'name' && editingId === null
                      ? generateSlug(value)
                      : previous.slug,
                }))
              }}
            />
          </label>

          {formLanguage === 'az' && (
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {text.slug}
              </span>

              <input
                value={form.slug}
                maxLength={120}
                className={inputClass}
                onChange={(event) => {
                  setForm((previous) => ({
                    ...previous,
                    slug: event.target.value,
                  }))
                }}
              />
            </label>
          )}

          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">
              {text.description}
            </span>

            <textarea
              rows={9}
              value={form[descriptionField]}
              className={inputClass}
              onChange={(event) => {
                setForm((previous) => ({
                  ...previous,
                  [descriptionField]: event.target.value,
                }))
              }}
            />
          </label>

          <div className="flex gap-3 border-t border-slate-800 pt-5">
            <button
              type="submit"
              disabled={busy}
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
            >
              <CheckCircle2 size={20} />
              {busy ? text.saving : text.save}
            </button>

            <button
              type="button"
              onClick={closeEditor}
              disabled={busy}
              className="rounded-xl border border-slate-700 px-6 py-3"
            >
              {text.cancel}
            </button>
          </div>

        </form>
      </dialog>

      {pendingDelete && (
        <ConfirmDelete
          name={localized(
            pendingDelete.name,
            pendingDelete.name_en,
            pendingDelete.name_ru,
          )}
          isDeleting={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}

    </section>
  )
}

export default AdminCategories