import { useEffect, useRef, useState } from 'react'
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
  Eye,
  EyeOff,
  X,
} from 'lucide-react'

import ConfirmDelete from './ConfirmDelete'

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

const translations = {
  az: {
    heading: 'Məqalələrin idarə edilməsi',
    description: 'Məqalələri yarat, redaktə et, yayımla və sil.',
    create: 'Yeni məqalə yarat',
    edit: 'Redaktə et',
    delete: 'Sil',
    refresh: 'Yenilə',
    all: 'Bütün məqalələr',
    published: 'Yayımlanmış',
    draft: 'Qaralama',
    publish: 'Yayımla',
    hide: 'Gizlət',
    search: 'Məqalə axtar...',
    title: 'Məqalənin başlığı',
    slug: 'Slug — URL adı',
    summary: 'Qısa açıqlama',
    content: 'Məqalənin tam mətni',
    category: 'Kateqoriya',
    selectCategory: 'Kateqoriya seçin',
    image: 'Şəklin URL ünvanı',
    status: 'Status',
    actions: 'Əməliyyatlar',
    save: 'Yadda saxla',
    saving: 'Saxlanılır...',
    cancel: 'Ləğv et',
    loading: 'Məqalələr yüklənir...',
    empty: 'Məqalə tapılmadı.',
    required: 'Azərbaycan dilində məcburi sahələri doldurun.',
    invalidSlug: 'Slug düzgün formada deyil.',
    invalidImage: 'Şəkil ünvanı düzgün deyil.',
    created: 'Məqalə uğurla yaradıldı.',
    updated: 'Məqalə uğurla yeniləndi.',
    deleted: 'Məqalə uğurla silindi.',
    publishSuccess: 'Məqalə yayımlandı.',
    hideSuccess: 'Məqalə qaralamaya keçirildi.',
    error: 'Əməliyyat zamanı xəta baş verdi.',
  },

  en: {
    heading: 'Article management',
    description: 'Create, edit, publish and delete articles.',
    create: 'Create new article',
    edit: 'Edit',
    delete: 'Delete',
    refresh: 'Refresh',
    all: 'All articles',
    published: 'Published',
    draft: 'Draft',
    publish: 'Publish',
    hide: 'Hide',
    search: 'Search articles...',
    title: 'Article title',
    slug: 'Slug — URL name',
    summary: 'Summary',
    content: 'Full article content',
    category: 'Category',
    selectCategory: 'Select a category',
    image: 'Image URL',
    status: 'Status',
    actions: 'Actions',
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    loading: 'Loading articles...',
    empty: 'No articles found.',
    required: 'Complete the required Azerbaijani fields.',
    invalidSlug: 'Invalid slug format.',
    invalidImage: 'Invalid image URL.',
    created: 'Article created successfully.',
    updated: 'Article updated successfully.',
    deleted: 'Article deleted successfully.',
    publishSuccess: 'Article published.',
    hideSuccess: 'Article moved to drafts.',
    error: 'An error occurred.',
  },

  ru: {
    heading: 'Управление статьями',
    description: 'Создавайте, редактируйте и удаляйте статьи.',
    create: 'Создать статью',
    edit: 'Редактировать',
    delete: 'Удалить',
    refresh: 'Обновить',
    all: 'Все статьи',
    published: 'Опубликовано',
    draft: 'Черновик',
    publish: 'Опубликовать',
    hide: 'Скрыть',
    search: 'Поиск статей...',
    title: 'Заголовок статьи',
    slug: 'Slug — название URL',
    summary: 'Краткое описание',
    content: 'Полный текст статьи',
    category: 'Категория',
    selectCategory: 'Выберите категорию',
    image: 'URL изображения',
    status: 'Статус',
    actions: 'Действия',
    save: 'Сохранить',
    saving: 'Сохранение...',
    cancel: 'Отмена',
    loading: 'Загрузка статей...',
    empty: 'Статьи не найдены.',
    required: 'Заполните обязательные поля на азербайджанском языке.',
    invalidSlug: 'Неверный формат slug.',
    invalidImage: 'Неверный URL изображения.',
    created: 'Статья успешно создана.',
    updated: 'Статья успешно обновлена.',
    deleted: 'Статья успешно удалена.',
    publishSuccess: 'Статья опубликована.',
    hideSuccess: 'Статья перемещена в черновики.',
    error: 'Произошла ошибка.',
  },
}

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

const languages = ['az', 'en', 'ru'] as const

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-400'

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
    .slice(0, 220)
    .replace(/-+$/g, '')
}

function AdminArticles() {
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
    useState<Article | null>(null)

  const [highlightedId, setHighlightedId] =
    useState<number | null>(null)

  const [statusId, setStatusId] =
    useState<number | null>(null)

  const [returnSlug, setReturnSlug] = useState('')
  const [search, setSearch] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const editorRef = useRef<HTMLDialogElement>(null)

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetAdminArticlesQuery()

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useGetCategoriesQuery()

  const [createArticle, { isLoading: creating }] =
    useCreateArticleMutation()

  const [updateArticle, { isLoading: updating }] =
    useUpdateArticleMutation()

  const [deleteArticle, { isLoading: deleting }] =
    useDeleteArticleMutation()

  const articles = data?.articles ?? []
  const categories = categoriesData?.categories ?? []

  const busy =
    creating ||
    updating ||
    deleting ||
    statusId !== null

  const publishedCount = articles.filter(
    (article) => article.is_published
  ).length

  const draftCount = articles.length - publishedCount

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

  const filteredArticles = articles.filter((article) => {
    const term = search.trim().toLowerCase()

    return [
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
    ].some((value) =>
      value?.toLowerCase().includes(term)
    )
  })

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

    const article = data?.articles?.find(
      (item) => item.slug === returnSlug
    )

    if (!article) return

    const frame = requestAnimationFrame(() => {
      setHighlightedId(article.id)

      document
        .getElementById(`admin-article-${article.id}`)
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

  function openEdit(article: Article) {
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
      image_url: article.image_url ?? '',
      is_published: article.is_published,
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

    if (
      !form.title.trim() ||
      !form.slug.trim() ||
      !form.summary.trim() ||
      !form.content.trim() ||
      !form.category_id
    ) {
      setFormLanguage('az')
      setError(text.required)
      return
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
      setFormLanguage('az')
      setError(text.invalidSlug)
      return
    }

    if (form.image_url.trim()) {
      try {
        const url = new URL(form.image_url.trim())

        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error()
        }
      } catch {
        setFormLanguage('az')
        setError(text.invalidImage)
        return
      }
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

        setSuccess(text.updated)
      } else {
        await createArticle(payload).unwrap()

        setSuccess(text.created)
      }

      setSearch('')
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
      await deleteArticle(pendingDelete.id).unwrap()

      setPendingDelete(null)
      setSuccess(text.deleted)

      void refetch()
    } catch {
      setPendingDelete(null)
      setError(text.error)
    }
  }

  async function handleToggleStatus(article: Article) {
    if (busy) return

    setStatusId(article.id)
    setError('')
    setSuccess('')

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
          ? text.hideSuccess
          : text.publishSuccess
      )

      await refetch()

      setHighlightedId(article.id)
    } catch {
      setError(text.error)
    } finally {
      setStatusId(null)
    }
  }

  const titleField =
    formLanguage === 'az'
      ? 'title'
      : formLanguage === 'en'
        ? 'title_en'
        : 'title_ru'

  const summaryField =
    formLanguage === 'az'
      ? 'summary'
      : formLanguage === 'en'
        ? 'summary_en'
        : 'summary_ru'

  const contentField =
    formLanguage === 'az'
      ? 'content'
      : formLanguage === 'en'
        ? 'content_en'
        : 'content_ru'

  return (
    <section className="mt-10 text-white">

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <BookOpen className="text-emerald-400" />
            {text.heading}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            {text.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={busy || categoriesLoading || categoriesError}
            onClick={openNew}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
          >
            <Plus size={20} />
            {text.create}
          </button>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={busy || isFetching}
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={isFetching ? 'animate-spin' : ''}
            />

            {text.refresh}
          </button>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: text.all,
            total: articles.length,
            color: 'text-sky-400',
          },
          {
            label: text.published,
            total: publishedCount,
            color: 'text-emerald-400',
          },
          {
            label: text.draft,
            total: draftCount,
            color: 'text-amber-400',
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <p className="text-sm text-slate-400">
              {item.label}
            </p>

            <p className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.total}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4">
        <Search size={20} className="text-slate-400" />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={text.search}
          className="w-full bg-transparent py-4 outline-none"
        />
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
          className="mb-5 flex items-center justify-between rounded-xl bg-red-500/10 p-4 text-red-400"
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

      {(isError || categoriesError) && (
        <p className="mb-5 rounded-xl bg-red-500/10 p-5 text-red-400">
          {text.error}
        </p>
      )}

      {isLoading && (
        <div className="p-12 text-center text-slate-400">
          <Loader2 className="mx-auto mb-4 animate-spin" />
          {text.loading}
        </div>
      )}

      {!isLoading && !isError && filteredArticles.length === 0 && (
        <div className="rounded-2xl border border-slate-800 p-12 text-center text-slate-400">
          {text.empty}
        </div>
      )}

      {filteredArticles.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">

          <table className="w-full text-left">
            <thead className="bg-slate-950 text-sm text-slate-400">
              <tr>
                <th className="p-5">ID</th>
                <th className="p-5">{text.title}</th>
                <th className="p-5">{text.category}</th>
                <th className="p-5">{text.status}</th>
                <th className="p-5">{text.actions}</th>
              </tr>
            </thead>

            <tbody>
              {filteredArticles.map((article) => (
                <tr
                  key={article.id}
                  id={`admin-article-${article.id}`}
                  className={`border-t border-slate-800 transition ${
                    highlightedId === article.id
                      ? 'bg-emerald-500/15 ring-1 ring-inset ring-emerald-400'
                      : 'hover:bg-slate-800/50'
                  }`}
                >
                  <td className="p-5 text-slate-400">
                    #{article.id}
                  </td>

                  <td className="p-5">
                    <p className="font-semibold">
                      {localized(
                        article.title,
                        article.title_en,
                        article.title_ru,
                      )}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {article.slug}
                    </p>

                    <div className="mt-2 flex gap-2 text-xs">
                      <span className="text-emerald-400">
                        AZ
                      </span>

                      <span className={
                        article.title_en &&
                        article.summary_en &&
                        article.content_en
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }>
                        EN
                      </span>

                      <span className={
                        article.title_ru &&
                        article.summary_ru &&
                        article.content_ru
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }>
                        RU
                      </span>
                    </div>
                  </td>

                  <td className="p-5 text-slate-300">
                    {localized(
                      article.category_name,
                      article.category_name_en,
                      article.category_name_ru,
                    )}
                  </td>

                  <td className="p-5">
                    <span
                      className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                        article.is_published
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {article.is_published
                        ? text.published
                        : text.draft}
                    </span>
                  </td>

                  <td className="p-5">
                    <div className="flex flex-wrap gap-2">

                      <button
                        type="button"
                        onClick={() => openEdit(article)}
                        disabled={busy}
                        className="flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-sky-400"
                      >
                        <Pencil size={16} />
                        {text.edit}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleStatus(article)}
                        disabled={busy}
                        className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-emerald-400"
                      >
                        {statusId === article.id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : article.is_published ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}

                        {article.is_published
                          ? text.hide
                          : text.publish}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPendingDelete(article)}
                        disabled={busy}
                        className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-400"
                      >
                        <Trash2 size={16} />
                        {text.delete}
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

      <dialog
        ref={editorRef}
        onCancel={(event) => {
          event.preventDefault()
          closeEditor()
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[95%] max-w-5xl overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl backdrop:bg-black/75"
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
          <div
            role="alert"
            className="mb-5 rounded-xl bg-red-500/10 p-4 text-red-400"
          >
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
              {text.title}
            </span>

            <input
              value={form[titleField]}
              maxLength={200}
              className={inputClass}
              onChange={(event) => {
                const value = event.target.value

                setForm((previous) => ({
                  ...previous,
                  [titleField]: value,
                  slug:
                    titleField === 'title' && editingId === null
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
                maxLength={220}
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
              {text.summary}
            </span>

            <textarea
              rows={3}
              value={form[summaryField]}
              className={inputClass}
              onChange={(event) => {
                setForm((previous) => ({
                  ...previous,
                  [summaryField]: event.target.value,
                }))
              }}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">
              {text.content}
            </span>

            <textarea
              rows={8}
              value={form[contentField]}
              className={inputClass}
              onChange={(event) => {
                setForm((previous) => ({
                  ...previous,
                  [contentField]: event.target.value,
                }))
              }}
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {text.category}
              </span>

              <select
                value={form.category_id}
                className={inputClass}
                disabled={categoriesLoading || categoriesError}
                onChange={(event) => {
                  setForm((previous) => ({
                    ...previous,
                    category_id: event.target.value,
                  }))
                }}
              >
                <option value="">
                  {text.selectCategory}
                </option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                  >
                    {localized(
                      category.name,
                      category.name_en,
                      category.name_ru,
                    )}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {text.image}
              </span>

              <input
                type="text"
                value={form.image_url}
                placeholder="https://..."
                className={inputClass}
                onChange={(event) => {
                  setForm((previous) => ({
                    ...previous,
                    image_url: event.target.value,
                  }))
                }}
              />
            </label>

          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 p-4">

            <input
              type="checkbox"
              checked={form.is_published}
              className="h-5 w-5 accent-emerald-500"
              onChange={(event) => {
                setForm((previous) => ({
                  ...previous,
                  is_published: event.target.checked,
                }))
              }}
            />

            {text.publish}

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
            pendingDelete.title,
            pendingDelete.title_en,
            pendingDelete.title_ru,
          )}
          isDeleting={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}

    </section>
  )
}

export default AdminArticles