import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// ==========================================
// REGISTER — QEYDİYYAT
// ==========================================

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface User {
  id: number
  name: string
  email: string
  role: 'user' | 'admin'
  created_at: string
}

export interface RegisterResponse {
  success: boolean
  message: string
  user: User
}

// ==========================================
// LOGIN — HESABA GİRİŞ
// ==========================================

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  success: boolean
  message: string
  token: string
  user: User
}

// ==========================================
// ME — CARİ İSTİFADƏÇİ
// ==========================================

export interface MeResponse {
  success: boolean
  user: User
}

// ==========================================
// ADMIN CHECK
// ==========================================

export interface AdminCheckResponse {
  success: boolean
  message: string
  user: User
}

// ==========================================
// ADMIN USERS
// ==========================================

export interface AdminUsersResponse {
  success: boolean
  users: User[]
  total: number
}

// ==========================================
// ADMIN STATS
// ==========================================

export interface AdminStats {
  total_users: number
  total_admins: number
  regular_users: number
}

export interface AdminStatsResponse {
  success: boolean
  stats: AdminStats
}

// ==========================================
// UPDATE USER ROLE
// ==========================================

export interface UpdateUserRoleRequest {
  id: number
  role: 'user' | 'admin'
}

export interface UpdateUserRoleResponse {
  success: boolean
  message: string
  user: User
}

// ==========================================
// DELETE USER
// ==========================================

export interface DeleteUserResponse {
  success: boolean
  message: string
  id: number
}

// ==========================================
// CATEGORIES — ÜÇDİLLİ KATEQORİYALAR
// ==========================================

export interface Category {
  id: number
  name: string
  slug: string
  description: string | null

  name_en?: string | null
  name_ru?: string | null

  description_en?: string | null
  description_ru?: string | null

  created_at: string
  updated_at: string
}

export interface CategoriesResponse {
  success: boolean
  categories: Category[]
  total: number
}

export interface CreateCategoryRequest {
  name: string
  slug: string
  description?: string | null

  name_en?: string | null
  name_ru?: string | null

  description_en?: string | null
  description_ru?: string | null
}

export interface UpdateCategoryRequest
  extends CreateCategoryRequest {
  id: number
}

export interface CategoryResponse {
  success: boolean
  message: string
  category: Category
}

export interface DeleteCategoryResponse {
  success: boolean
  message: string
  id: number
}

// ==========================================
// ARTICLES — ÜÇDİLLİ MƏQALƏLƏR
// ==========================================

export interface Article {
  id: number

  title: string
  title_en?: string | null
  title_ru?: string | null

  slug: string

  summary: string
  summary_en?: string | null
  summary_ru?: string | null

  content: string
  content_en?: string | null
  content_ru?: string | null

  category_id: number
  author_id: number | null
  image_url: string | null
  is_published: boolean

  created_at: string
  updated_at: string

  category_name: string
  category_name_en?: string | null
  category_name_ru?: string | null

  category_slug: string
  author_name: string | null
}

export interface ArticlesResponse {
  success: boolean
  articles: Article[]
  total?: number
}

export interface ArticleResponse {
  success: boolean
  article: Article
}

// ==========================================
// CREATE ARTICLE
// ==========================================

export interface CreateArticleRequest {
  title: string
  title_en?: string | null
  title_ru?: string | null

  slug: string

  summary: string
  summary_en?: string | null
  summary_ru?: string | null

  content: string
  content_en?: string | null
  content_ru?: string | null

  category_id: number
  image_url?: string | null
  is_published: boolean
}

// ==========================================
// UPDATE ARTICLE
// ==========================================

export interface UpdateArticleRequest
  extends CreateArticleRequest {
  id: number
}

// ==========================================
// ARTICLE MUTATION RESPONSE
// ==========================================

export interface ArticleMutationResponse {
  success: boolean
  message: string
  article: Omit<
    Article,
    | 'category_name'
    | 'category_name_en'
    | 'category_name_ru'
    | 'category_slug'
    | 'author_name'
  >
}

export interface DeleteArticleResponse {
  success: boolean
  message: string
  id: number
}

// ==========================================
// KNOWHUB — QUESTIONS — SUALLAR
// ==========================================

export interface Question {
  id: number
  title: string
  content: string
  category_id: number
  author_id: number | null
  created_at: string
  updated_at: string

  category_name: string
  category_name_en?: string | null
  category_name_ru?: string | null

  category_slug: string
  author_name: string | null
  answers_count: number
}

export interface QuestionsResponse {
  success: boolean
  questions: Question[]
  total?: number
}

export interface QuestionResponse {
  success: boolean
  question: Question
}

export interface CreateQuestionRequest {
  title: string
  content: string
  category_id: number
}

export interface UpdateQuestionRequest
  extends CreateQuestionRequest {
  id: number
}

export interface QuestionMutationResponse {
  success: boolean
  message: string
  question: Omit<
    Question,
    | 'category_name'
    | 'category_name_en'
    | 'category_name_ru'
    | 'category_slug'
    | 'author_name'
    | 'answers_count'
  >
}

export interface DeleteQuestionResponse {
  success: boolean
  message: string
  id: number
}

// ==========================================
// KNOWHUB — ANSWERS — CAVABLAR
// ==========================================

export interface Answer {
  id: number
  question_id: number
  author_id: number | null
  content: string
  created_at: string
  updated_at: string
  author_name: string | null
}

export interface AnswersResponse {
  success: boolean
  answers: Answer[]
  total: number
}

export interface CreateAnswerRequest {
  question_id: number
  content: string
}

export interface UpdateAnswerRequest {
  id: number
  content: string
}

export interface AnswerMutationResponse {
  success: boolean
  message: string
  answer: Omit<Answer, 'author_name'>
}

export interface DeleteAnswerResponse {
  success: boolean
  message: string
  id: number
}

// ==========================================
// RTK QUERY — API
// ==========================================

export const api = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl:
      import.meta.env.VITE_API_URL ||
      'http://localhost:5000/api',

    prepareHeaders: (headers, { getState }) => {
      const state = getState() as {
        auth: {
          token: string | null
        }
      }

      const token = state.auth.token

      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }

      return headers
    },
  }),

  tagTypes: [
    'Users',
    'Articles',
    'Categories',
    'Questions',
    'Answers',
  ],

  endpoints: (builder) => ({

    // ======================================
    // AUTH — QEYDİYYAT VƏ GİRİŞ
    // ======================================

    register: builder.mutation<
      RegisterResponse,
      RegisterRequest
    >({
      query: (data) => ({
        url: '/auth/register',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Users'],
    }),

    login: builder.mutation<
      LoginResponse,
      LoginRequest
    >({
      query: (data) => ({
        url: '/auth/login',
        method: 'POST',
        body: data,
      }),
    }),

    getMe: builder.query<MeResponse, void>({
      query: () => '/auth/me',
    }),

    adminCheck: builder.query<
      AdminCheckResponse,
      void
    >({
      query: () => '/auth/admin-check',
    }),

    // ======================================
    // ADMIN — İSTİFADƏÇİLƏR
    // ======================================

    getAdminUsers: builder.query<
      AdminUsersResponse,
      void
    >({
      query: () => '/admin/users',
      providesTags: ['Users'],
      keepUnusedDataFor: 0,
    }),

    // ======================================
    // ADMIN — STATİSTİKA
    // ======================================

    getAdminStats: builder.query<
      AdminStatsResponse,
      void
    >({
      query: () => '/admin/stats',
      providesTags: ['Users'],
      keepUnusedDataFor: 0,
    }),

    // ======================================
    // ADMIN — ROLUN DƏYİŞDİRİLMƏSİ
    // ======================================

    updateUserRole: builder.mutation<
      UpdateUserRoleResponse,
      UpdateUserRoleRequest
    >({
      query: ({ id, role }) => ({
        url: `/admin/users/${id}/role`,
        method: 'PATCH',
        body: { role },
      }),
      invalidatesTags: ['Users'],
    }),

    // ======================================
    // ADMIN — İSTİFADƏÇİNİN SİLİNMƏSİ
    // ======================================

    deleteUser: builder.mutation<
      DeleteUserResponse,
      number
    >({
      query: (id) => ({
        url: `/admin/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        'Users',
        'Articles',
        'Questions',
        'Answers',
      ],
    }),

    // ======================================
    // GET — KATEQORİYALAR
    // ======================================

    getCategories: builder.query<
      CategoriesResponse,
      void
    >({
      query: () => '/categories',
      providesTags: ['Categories'],
    }),

    // ======================================
    // POST — KATEQORİYA YARATMAQ
    // ======================================

    createCategory: builder.mutation<
      CategoryResponse,
      CreateCategoryRequest
    >({
      query: (data) => ({
        url: '/categories',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Categories'],
    }),

    // ======================================
    // PUT — KATEQORİYANI YENİLƏMƏK
    // ======================================

    updateCategory: builder.mutation<
      CategoryResponse,
      UpdateCategoryRequest
    >({
      query: ({ id, ...data }) => ({
        url: `/categories/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [
        'Categories',
        'Articles',
        'Questions',
      ],
    }),

    // ======================================
    // DELETE — KATEQORİYANI SİLMƏK
    // ======================================

    deleteCategory: builder.mutation<
      DeleteCategoryResponse,
      number
    >({
      query: (id) => ({
        url: `/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Categories'],
    }),

    // ======================================
    // GET — YAYIMLANMIŞ MƏQALƏLƏR
    // ======================================

    getArticles: builder.query<
      ArticlesResponse,
      void
    >({
      query: () => '/articles',
      providesTags: ['Articles'],
    }),

    // ======================================
    // GET — FƏRDİ MƏQALƏ
    // ======================================

    getArticleBySlug: builder.query<
      ArticleResponse,
      string
    >({
      query: (slug) =>
        `/articles/${encodeURIComponent(slug)}`,
      providesTags: ['Articles'],
    }),

    // ======================================
    // GET — ADMIN ÜÇÜN BÜTÜN MƏQALƏLƏR
    // ======================================

    getAdminArticles: builder.query<
      ArticlesResponse,
      void
    >({
      query: () => '/articles/admin',
      providesTags: ['Articles'],
      keepUnusedDataFor: 0,
    }),

    // ======================================
    // POST — MƏQALƏ YARATMAQ
    // ======================================

    createArticle: builder.mutation<
      ArticleMutationResponse,
      CreateArticleRequest
    >({
      query: (data) => ({
        url: '/articles',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Articles'],
    }),

    // ======================================
    // PUT — MƏQALƏNİ YENİLƏMƏK
    // ======================================

    updateArticle: builder.mutation<
      ArticleMutationResponse,
      UpdateArticleRequest
    >({
      query: ({ id, ...data }) => ({
        url: `/articles/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Articles'],
    }),

    // ======================================
    // DELETE — MƏQALƏNİ SİLMƏK
    // ======================================

    deleteArticle: builder.mutation<
      DeleteArticleResponse,
      number
    >({
      query: (id) => ({
        url: `/articles/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Articles'],
    }),

    // ======================================
    // KNOWHUB — BÜTÜN SUALLAR
    // ======================================

    getQuestions: builder.query<
      QuestionsResponse,
      void
    >({
      query: () => '/questions',
      providesTags: ['Questions'],
    }),

    // ======================================
    // KNOWHUB — FƏRDİ SUAL
    // ======================================

    getQuestionById: builder.query<
      QuestionResponse,
      number
    >({
      query: (id) => `/questions/${id}`,
      providesTags: ['Questions'],
    }),

    // ======================================
    // KNOWHUB — SUAL YARATMAQ
    // ======================================

    createQuestion: builder.mutation<
      QuestionMutationResponse,
      CreateQuestionRequest
    >({
      query: (data) => ({
        url: '/questions',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Questions'],
    }),

    // ======================================
    // KNOWHUB — SUALI YENİLƏMƏK
    // ======================================

    updateQuestion: builder.mutation<
      QuestionMutationResponse,
      UpdateQuestionRequest
    >({
      query: ({ id, ...data }) => ({
        url: `/questions/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Questions'],
    }),

    // ======================================
    // KNOWHUB — SUALI SİLMƏK
    // ======================================

    deleteQuestion: builder.mutation<
      DeleteQuestionResponse,
      number
    >({
      query: (id) => ({
        url: `/questions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Questions', 'Answers'],
    }),

    // ======================================
    // KNOWHUB — SUALIN CAVABLARI
    // ======================================

    getAnswersByQuestion: builder.query<
      AnswersResponse,
      number
    >({
      query: (questionId) =>
        `/answers/question/${questionId}`,
      providesTags: ['Answers'],
    }),

    // ======================================
    // KNOWHUB — CAVAB YARATMAQ
    // ======================================

    createAnswer: builder.mutation<
      AnswerMutationResponse,
      CreateAnswerRequest
    >({
      query: (data) => ({
        url: '/answers',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Answers', 'Questions'],
    }),

    // ======================================
    // KNOWHUB — CAVABI YENİLƏMƏK
    // ======================================

    updateAnswer: builder.mutation<
      AnswerMutationResponse,
      UpdateAnswerRequest
    >({
      query: ({ id, content }) => ({
        url: `/answers/${id}`,
        method: 'PUT',
        body: { content },
      }),
      invalidatesTags: ['Answers'],
    }),

    // ======================================
    // KNOWHUB — CAVABI SİLMƏK
    // ======================================

    deleteAnswer: builder.mutation<
      DeleteAnswerResponse,
      number
    >({
      query: (id) => ({
        url: `/answers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Answers', 'Questions'],
    }),

  }),
})

// ==========================================
// RTK QUERY HOOKS
// ==========================================

export const {
  useRegisterMutation,
  useLoginMutation,

  useGetMeQuery,
  useLazyGetMeQuery,

  useAdminCheckQuery,
  useLazyAdminCheckQuery,

  useGetAdminUsersQuery,
  useGetAdminStatsQuery,
  useUpdateUserRoleMutation,
  useDeleteUserMutation,

  // CATEGORIES

  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,

  // ARTICLES

  useGetArticlesQuery,
  useGetArticleBySlugQuery,
  useGetAdminArticlesQuery,
  useCreateArticleMutation,
  useUpdateArticleMutation,
  useDeleteArticleMutation,

  // KNOWHUB — QUESTIONS

  useGetQuestionsQuery,
  useGetQuestionByIdQuery,
  useCreateQuestionMutation,
  useUpdateQuestionMutation,
  useDeleteQuestionMutation,

  // KNOWHUB — ANSWERS

  useGetAnswersByQuestionQuery,
  useCreateAnswerMutation,
  useUpdateAnswerMutation,
  useDeleteAnswerMutation,

} = api