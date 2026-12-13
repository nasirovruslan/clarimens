import { useEffect } from "react"
import { useTranslation } from "react-i18next"

import {
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom"

import {
  BookOpen,
  Search,
  ArrowRight,
  Loader2,
  AlertCircle,
  Layers,
} from "lucide-react"

import {
  useGetArticlesQuery,
  useGetCategoriesQuery,
} from "../services/api"

function Explore() {
  const { t, i18n } = useTranslation()

  // Aktiv dilin müəyyən edilməsi
  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "az"
  ).split("-")[0].toLowerCase()

  const locale =
    language === "en"
      ? "en"
      : language === "ru"
        ? "ru"
        : "az"

  // Məlumatın seçilmiş dilə uyğun göstərilməsi
  function localizedText(
    az: string,
    en?: string | null,
    ru?: string | null
  ) {
    if (language === "en") {
      return en?.trim() || az
    }

    if (language === "ru") {
      return ru?.trim() || az
    }

    return az
  }

  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  // Axtarış və kateqoriyanın URL-dən alınması
  const search = searchParams.get("q") ?? ""

  const selectedCategory =
    searchParams.get("category") ?? "all"

  // Axtarış sözünün saxlanılması
  function setSearch(value: string) {
    const params = new URLSearchParams(searchParams)

    if (value) {
      params.set("q", value)
    } else {
      params.delete("q")
    }

    setSearchParams(params, { replace: true })
  }

  // Kateqoriya seçiminin saxlanılması
  function setSelectedCategory(value: string) {
    const params = new URLSearchParams(searchParams)

    if (value === "all") {
      params.delete("category")
    } else {
      params.set("category", value)
    }

    setSearchParams(params, { replace: true })
  }

  // Bütün filtrlərin təmizlənməsi
  function clearFilters() {
    const params = new URLSearchParams(searchParams)

    params.delete("q")
    params.delete("category")

    setSearchParams(params, { replace: true })
  }

  // Məqalələrin API-dən alınması
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetArticlesQuery()

  // Kateqoriyaların API-dən alınması
  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery()

  const articles = data?.articles ?? []
  const categories = categoriesData?.categories ?? []

  // Əvvəlki sürüşdürmə mövqeyinin bərpası
  useEffect(() => {
    if (isLoading || categoriesLoading || isError) return

    const key = `clarimens_scroll_${location.key}`
    const savedPosition = sessionStorage.getItem(key)

    if (savedPosition === null) return

    const frame = requestAnimationFrame(() => {
      window.scrollTo({
        top: Number(savedPosition),
        left: 0,
        behavior: "instant",
      })

      sessionStorage.removeItem(key)
    })

    return () => cancelAnimationFrame(frame)
  }, [
    isLoading,
    categoriesLoading,
    isError,
    location.key,
  ])

  // ==========================================
  // MƏQALƏLƏRİN ÜÇDİLLİ MƏLUMATLARI
  // ==========================================

  const localizedArticles = articles.map((article) => ({
    ...article,

    localizedTitle: localizedText(
      article.title,
      article.title_en,
      article.title_ru
    ),

    localizedSummary: localizedText(
      article.summary,
      article.summary_en,
      article.summary_ru
    ),

    localizedCategoryName: localizedText(
      article.category_name,
      article.category_name_en,
      article.category_name_ru
    ),
  }))

  // ==========================================
  // DİLƏ UYĞUN AXTARIŞ VƏ FİLTRLƏMƏ
  // ==========================================

  const searchValue = search
    .trim()
    .toLocaleLowerCase(locale)

  const filteredArticles = localizedArticles.filter(
    (article) => {
      const matchesSearch =
        article.localizedTitle
          .toLocaleLowerCase(locale)
          .includes(searchValue) ||

        article.localizedSummary
          .toLocaleLowerCase(locale)
          .includes(searchValue)

      const matchesCategory =
        selectedCategory === "all" ||
        String(article.category_id) === selectedCategory

      return matchesSearch && matchesCategory
    }
  )

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* SƏHİFƏNİN BAŞLIĞI */}

        <section className="mb-12">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm text-sky-400">

            <BookOpen size={17} />

            <span>
              <span translate="no">CLARIMENS</span>{" "}
              {t("explore.badge")}
            </span>

          </div>

          <h1 className="bg-gradient-to-r from-sky-400 via-violet-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">

            {t("explore.title")}

          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">

            {t("explore.description")}

          </p>

        </section>

        {/* AXTARIŞ VƏ KATEQORİYA FİLTRİ */}

        <section className="mb-8 flex flex-col gap-4 md:flex-row">

          <div className="relative flex-1">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder={t("explore.searchPlaceholder")}
              aria-label={t("explore.searchLabel")}
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-4 pl-12 pr-4 text-white outline-none transition focus:border-sky-500"
            />

          </div>

          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
            disabled={categoriesLoading || categoriesError}
            aria-label={t("explore.categoryLabel")}
            className="rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 text-slate-200 outline-none focus:border-sky-500 disabled:opacity-50 md:min-w-56"
          >

            <option value="all">

              {categoriesLoading
                ? t("explore.categoriesLoading")
                : t("explore.allCategories")}

            </option>

            {categories.map((category) => (

              <option
                key={category.id}
                value={String(category.id)}
              >

                {localizedText(
                  category.name,
                  category.name_en,
                  category.name_ru
                )}

              </option>

            ))}

          </select>

        </section>

        {/* KATEQORİYALARIN YÜKLƏNMƏ XƏTASI */}

        {categoriesError && (

          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">

            <p>{t("explore.categoriesError")}</p>

            <button
              onClick={() => refetchCategories()}
              className="mt-3 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
            >

              {t("explore.retry")}

            </button>

          </div>

        )}

        {/* MƏQALƏLƏRİN YÜKLƏNMƏ VƏZİYYƏTİ */}

        {isLoading && (

          <div className="flex flex-col items-center justify-center py-24 text-slate-400">

            <Loader2
              size={40}
              className="mb-4 animate-spin text-sky-400"
            />

            {t("explore.articlesLoading")}

          </div>

        )}

        {/* MƏQALƏLƏRİN YÜKLƏNMƏ XƏTASI */}

        {isError && (

          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center">

            <AlertCircle
              size={36}
              className="mx-auto mb-4 text-red-400"
            />

            <p className="text-red-300">

              {t("explore.articlesError")}

            </p>

            <button
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-600"
            >

              {t("explore.retry")}

            </button>

          </div>

        )}

        {/* MƏQALƏLƏRİN SİYAHISI */}

        {!isLoading && !isError && (

          <>

            <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">

              <Layers size={18} />

              {t("explore.articleCount", {
                filtered: filteredArticles.length,
                total: articles.length,
              })}

            </div>

            {filteredArticles.length === 0 ? (

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

                <BookOpen
                  size={40}
                  className="mx-auto mb-4 text-slate-500"
                />

                <h2 className="text-xl font-semibold">

                  {t("explore.noArticles")}

                </h2>

                <p className="mt-2 text-slate-400">

                  {selectedCategory !== "all" &&
                  !search.trim()
                    ? t("explore.emptyCategory")
                    : t("explore.noSearchResults")}

                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white hover:bg-sky-600"
                >

                  {t("explore.clearFilters")}

                </button>

              </div>

            ) : (

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                {filteredArticles.map((article) => (

                  <article
                    key={article.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10"
                  >

                    {/* MƏQALƏNİN ŞƏKLİ */}

                    {article.image_url ? (

                      <img
                        src={article.image_url}
                        alt={article.localizedTitle}
                        loading="lazy"
                        className="h-48 w-full object-cover"
                      />

                    ) : (

                      <div className="flex h-48 items-center justify-center bg-gradient-to-br from-sky-500/20 via-violet-500/20 to-purple-500/20">

                        <BookOpen
                          size={64}
                          className="text-sky-400 transition duration-300 group-hover:scale-110"
                        />

                      </div>

                    )}

                    <div className="flex flex-1 flex-col p-6">

                      {/* ÜÇDİLLİ KATEQORİYA ADI */}

                      <span className="mb-4 w-fit rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">

                        {article.localizedCategoryName}

                      </span>

                      {/* ÜÇDİLLİ MƏQALƏ BAŞLIĞI */}

                      <h2 className="mb-3 text-xl font-bold text-white transition group-hover:text-sky-400">

                        {article.localizedTitle}

                      </h2>

                      {/* ÜÇDİLLİ MƏQALƏ XÜLASƏSİ */}

                      <p className="mb-6 flex-1 leading-relaxed text-slate-400">

                        {article.localizedSummary}

                      </p>

                      {/* MÜƏLLİF */}

                      <div
                        translate="no"
                        className="mb-5 text-sm text-slate-500"
                      >

                        {article.author_name || "CLARIMENS"}

                      </div>

                      {/* MƏQALƏNİN OXUNMASI */}

                      <Link
                        to={`/articles/${article.slug}`}
                        onClick={() => {
                          sessionStorage.setItem(
                            `clarimens_scroll_${location.key}`,
                            String(window.scrollY)
                          )
                        }}
                        state={{
                          from:
                            location.pathname +
                            location.search,
                        }}
                        className="flex items-center justify-between border-t border-slate-800 pt-4 font-semibold text-sky-400 transition hover:text-sky-300"
                      >

                        {t("explore.readArticle")}

                        <ArrowRight size={19} />

                      </Link>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </>

        )}

      </div>

    </main>
  )
}

export default Explore