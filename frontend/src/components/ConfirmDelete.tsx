import { useEffect, useRef } from 'react'
import { Trash2, X, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type Props = {
  name: string
  isDeleting?: boolean
  onConfirm: () => void
  onCancel: () => void
}

const translations = {
  az: {
    title: 'Silmə əməliyyatı',
    question: 'Bu məlumatı silmək istəyirsiniz?',
    warning: 'Bu əməliyyatı geri qaytarmaq mümkün deyil.',
    cancel: 'Ləğv et',
    confirm: 'Sil',
    deleting: 'Silinir...',
  },

  en: {
    title: 'Confirm deletion',
    question: 'Do you want to delete this item?',
    warning: 'This action cannot be undone.',
    cancel: 'Cancel',
    confirm: 'Delete',
    deleting: 'Deleting...',
  },

  ru: {
    title: 'Подтверждение удаления',
    question: 'Вы хотите удалить эту запись?',
    warning: 'Это действие нельзя отменить.',
    cancel: 'Отмена',
    confirm: 'Удалить',
    deleting: 'Удаление...',
  },
}

function ConfirmDelete({
  name,
  isDeleting = false,
  onConfirm,
  onCancel,
}: Props) {
  const { i18n } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)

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

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (!dialog.open) {
      dialog.showModal()
    }

    return () => {
      if (dialog.open) {
        dialog.close()
      }
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-delete-title"
      onCancel={(event) => {
        event.preventDefault()

        if (!isDeleting) {
          onCancel()
        }
      }}
      className="fixed inset-0 m-auto w-[92%] max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-7 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
          <Trash2 size={27} />
        </div>

        <button
          type="button"
          disabled={isDeleting}
          onClick={onCancel}
          aria-label={text.cancel}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50"
        >
          <X size={22} />
        </button>

      </div>

      <h2
        id="confirm-delete-title"
        className="mt-6 text-2xl font-bold"
      >
        {text.title}
      </h2>

      <p className="mt-3 text-slate-300">
        {text.question}
      </p>

      <div className="mt-4 rounded-xl border border-slate-700 bg-slate-950 p-4 font-semibold text-emerald-400">
        {name}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-red-400">
        {text.warning}
      </p>

      <div className="mt-7 flex gap-3">

        <button
          type="button"
          autoFocus
          onClick={onCancel}
          disabled={isDeleting}
          className="flex-1 rounded-xl border border-slate-600 px-4 py-3 font-semibold transition hover:bg-slate-800 disabled:opacity-50"
        >
          {text.cancel}
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isDeleting}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-500 disabled:opacity-50"
        >
          {isDeleting ? (
            <Loader2
              size={18}
              className="animate-spin"
            />
          ) : (
            <Trash2 size={18} />
          )}

          {isDeleting
            ? text.deleting
            : text.confirm}

        </button>

      </div>
    </dialog>
  )
}

export default ConfirmDelete