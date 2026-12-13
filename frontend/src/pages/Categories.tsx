import {
  Atom,
  Cpu,
  BrainCircuit,
  Landmark,
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  Telescope,
  Layers,
  RefreshCw,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'
import { useGetCategoriesQuery } from '../services/api'

const categoryIcons = {
  elm: Atom,
  texnologiya: Cpu,
  'suni-intellekt': BrainCircuit,
  tarix: Landmark,
  felsefe: BookOpen,
  psixologiya: Brain,
  iqtisadiyyat: ChartNoAxesCombined,
  kosmos: Telescope,
}

function Categories() {
  const { t, i18n } = useTranslation()

  const language = (
    i18n.resolvedLanguage || i18n.language || 'az'
  ).split('-')[0].toLowerCase()

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCategoriesQuery()

  const categories = data?.categories ?? []

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white md:px-10">

      <div className="mx-auto max-w-7xl">

        {/* SƏHİFƏNİN BAŞLIĞI */}

        <div className="mb-12">

          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            <span translate="no">CLARIMENS</span>
            {' • '}
            {t('categories.badge')}
          </span>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            {t('categories.title')}
            <span className="text-emerald-400">
              {' '}
              {t('categories.titleHighlight')}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            {t('categories.description')}
          </p>

        </div>

        {/* YÜKLƏNMƏ VƏZİYYƏTİ */}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24">

            <RefreshCw className="h-10 w-10 animate-spin text-emerald-400" />

            <p className="mt-4 text-slate-400">
              {t('categories.loading')}
            </p>

          </div>
        )}

        {/* XƏTA VƏZİYYƏTİ */}

        {isError && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center">

            <h2 className="text-xl font-semibold text-red-400">
              {t('categories.errorTitle')}
            </h2>

            <p className="mt-3 text-slate-400">
              {t('categories.errorDescription')}
            </p>

            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="mt-6 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
            >
              {isFetching
                ? t('common.loading')
                : t('common.retry')}
            </button>

          </div>
        )}

        {/* BOŞ SİYAHI */}

        {!isLoading && !isError && categories.length === 0 && (
          <div className="rounded-2xl border border-slate-800 p-12 text-center">

            <Layers className="mx-auto h-12 w-12 text-slate-500" />

            <p className="mt-4 text-slate-400">
              {t('categories.empty')}
            </p>

          </div>
        )}

        {/* KATEQORİYALAR */}

        {!isLoading && !isError && categories.length > 0 && (
          <>

            <div className="mb-6 flex items-center justify-between">

              <p className="text-sm text-slate-400">
                {t('categories.categoryCount', {
                  total: categories.length,
                })}
              </p>

              <button
                onClick={() => refetch()}
                disabled={isFetching}
                className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-emerald-400 hover:text-emerald-400 disabled:opacity-50"
              >

                <RefreshCw
                  className={`h-4 w-4 ${
                    isFetching ? 'animate-spin' : ''
                  }`}
                />

                {t('common.refresh')}

              </button>

            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {categories.map((category) => {

                const Icon =
                  categoryIcons[
                    category.slug as keyof typeof categoryIcons
                  ] || Layers

                // KATEQORİYANIN ADININ DİLƏ UYĞUN SEÇİLMƏSİ

                const localizedName =
                  language === 'en'
                    ? category.name_en?.trim() || category.name
                    : language === 'ru'
                      ? category.name_ru?.trim() || category.name
                      : category.name

                // KATEQORİYANIN TƏSVİRİNİN DİLƏ UYĞUN SEÇİLMƏSİ

                const localizedDescription =
                  language === 'en'
                    ? category.description_en?.trim() ||
                      category.description
                    : language === 'ru'
                      ? category.description_ru?.trim() ||
                        category.description
                      : category.description

                return (
                  <article
                    key={category.id}
                    className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5"
                  >

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition group-hover:bg-emerald-500/20">

                      <Icon className="h-7 w-7" />

                    </div>

                    <h2 className="mt-6 text-xl font-bold text-white transition group-hover:text-emerald-400">
                      {localizedName}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {localizedDescription?.trim() ||
                        t('categories.defaultDescription')}
                    </p>

                    <div className="mt-6 border-t border-slate-800 pt-4">

                      <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                        {t('categories.knowledgeArea')}
                      </span>

                    </div>

                  </article>
                )
              })}

            </div>

          </>
        )}

      </div>

    </main>
  )
}

export default Categories