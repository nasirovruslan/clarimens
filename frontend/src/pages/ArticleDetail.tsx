import { useEffect } from "react"
import { useTranslation } from "react-i18next"

import {
  useParams,
  useLocation,
  useNavigate,
} from "react-router-dom"

import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  UserRound,
  Loader2,
  AlertCircle,
} from "lucide-react"

import { useGetArticleBySlugQuery } from "../services/api"

function ArticleDetail() {
  const { t, i18n } = useTranslation()

  const { slug } = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  // AKTİV DİLİN MÜƏYYƏN EDİLMƏSİ

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "az"
  ).split("-")[0].toLowerCase()

  // MƏLUMATIN SEÇİLMİŞ DİLƏ UYĞUN GÖSTƏRİLMƏSİ

  function localizedText(
    az: string,
    en?: string | null,
    ru?: string | null
  ) {
    if (currentLanguage === "en") {
      return en?.trim() || az
    }

    if (currentLanguage === "ru") {
      return ru?.trim() || az
    }

    return az
  }

  // TARİXİN SEÇİLMİŞ DİLƏ UYĞUN GÖSTƏRİLMƏSİ

  const dateLocale =
    currentLanguage === "ru"
      ? "ru-RU"
      : currentLanguage === "en"
        ? "en-GB"
        : "az-AZ"

  const previousPage = location.state?.from

  const hasPreviousPage =
    typeof previousPage === "string" &&
    (previousPage === "/explore" ||
      previousPage.startsWith("/explore?"))

  // MƏQALƏNİN YUXARIDAN AÇILMASI

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    })
  }, [slug])

  // ƏVVƏLKİ SƏHİFƏYƏ QAYITMAQ

  function handleGoBack() {
    if (hasPreviousPage) {
      navigate(-1)
    } else {
      navigate("/explore", { replace: true })
    }
  }

  // MƏQALƏNİN API-DƏN ALINMASI

  const { data, isLoading, isError, refetch } =
    useGetArticleBySlugQuery(slug ?? "", {
      skip: !slug,
    })

  const article = data?.article

  // ==========================================
  // MƏQALƏNİN ÜÇDİLLİ MƏLUMATLARI
  // ==========================================

  const localizedTitle = article
    ? localizedText(
        article.title,
        article.title_en,
        article.title_ru
      )
    : ""

  const localizedSummary = article
    ? localizedText(
        article.summary,
        article.summary_en,
        article.summary_ru
      )
    : ""

  const localizedContent = article
    ? localizedText(
        article.content,
        article.content_en,
        article.content_ru
      )
    : ""

  const localizedCategoryName = article
    ? localizedText(
        article.category_name,
        article.category_name_en,
        article.category_name_ru
      )
    : ""

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white sm:px-8 lg:px-12">

      <div className="mx-auto max-w-4xl">

        {/* GERİ QAYITMAQ */}

        <button
          type="button"
          onClick={handleGoBack}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
        >

          <ArrowLeft size={20} />

          {t("articleDetail.backToArticles")}

        </button>

        {/* YÜKLƏNMƏ VƏZİYYƏTİ */}

        {isLoading && (

          <div className="flex flex-col items-center justify-center py-24 text-slate-400">

            <Loader2
              size={40}
              className="mb-4 animate-spin text-sky-400"
            />

            {t("articleDetail.loading")}

          </div>

        )}

        {/* XƏTA VƏZİYYƏTİ */}

        {!isLoading && (isError || !article) && (

          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-10 text-center">

            <AlertCircle
              size={40}
              className="mx-auto mb-4 text-red-400"
            />

            <h1 className="text-2xl font-bold">

              {t("articleDetail.errorTitle")}

            </h1>

            <p className="mt-3 text-slate-400">

              {t("articleDetail.errorDescription")}

            </p>

            {slug && (

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-6 rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white hover:bg-sky-600"
              >

                {t("articleDetail.retry")}

              </button>

            )}

          </div>

        )}

        {/* MƏQALƏNİN TAM GÖRÜNÜŞÜ */}

        {!isLoading && !isError && article && (

          <article className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">

            {/* MƏQALƏNİN ƏSAS ŞƏKLİ */}

            {article.image_url ? (

              <img
                src={article.image_url}
                alt={localizedTitle}
                className="h-64 w-full object-cover sm:h-80"
              />

            ) : (

              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-sky-500/20 via-violet-500/20 to-purple-500/20 sm:h-80">

                <BookOpen
                  size={90}
                  className="text-sky-400"
                />

              </div>

            )}

            <div className="p-6 sm:p-10">

              {/* ÜÇDİLLİ KATEQORİYA */}

              <span className="inline-flex rounded-full bg-sky-500/10 px-4 py-2 text-sm font-semibold text-sky-400">

                {localizedCategoryName}

              </span>

              {/* ÜÇDİLLİ BAŞLIQ */}

              <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-5xl">

                {localizedTitle}

              </h1>

              {/* MÜƏLLİF VƏ TARİX */}

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-slate-400">

                <span className="flex items-center gap-2">

                  <UserRound size={18} />

                  <span translate="no">

                    {article.author_name || "CLARIMENS"}

                  </span>

                </span>

                <span className="flex items-center gap-2">

                  <CalendarDays size={18} />

                  {new Date(
                    article.created_at
                  ).toLocaleDateString(dateLocale)}

                </span>

              </div>

              {/* ÜÇDİLLİ QISA AÇIQLAMA */}

              <div className="my-8 rounded-r-xl border-l-4 border-sky-500 bg-sky-500/5 p-5 text-lg leading-relaxed text-slate-300">

                {localizedSummary}

              </div>

              {/* MƏQALƏNİN ÜÇDİLLİ TAM MƏTNİ */}

              <div className="whitespace-pre-wrap break-words text-lg leading-loose text-slate-300">

                {localizedContent}

              </div>

              {/* AŞAĞI HİSSƏ */}

              <div className="mt-10 border-t border-slate-800 pt-6">

                <button
                  type="button"
                  onClick={handleGoBack}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-600"
                >

                  <ArrowLeft size={19} />

                  {t("articleDetail.backToOtherArticles")}

                </button>

              </div>

            </div>

          </article>

        )}

      </div>

    </main>
  )
}

export default ArticleDetail