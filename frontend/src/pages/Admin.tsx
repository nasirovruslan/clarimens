import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import AdminCategories from '../components/AdminCategories'
import AdminArticles from '../components/AdminArticles'
import AdminCommunity from '../components/AdminCommunity'

import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'

import {
  Users,
  ShieldCheck,
  UserRound,
  Search,
  RefreshCw,
  LayoutDashboard,
  AlertCircle,
  LoaderCircle,
  CheckCircle2,
  Trash2,
} from 'lucide-react'

import {
  useGetAdminUsersQuery,
  useGetAdminStatsQuery,
  useUpdateUserRoleMutation,
  useDeleteUserMutation,
} from '../services/api'

import type { User } from '../services/api'

// ==========================================
// ADMIN PANEL — ÜÇDİLLİ TƏRCÜMƏLƏR
// ==========================================

const adminTranslations = {
  az: {
    badge: 'CLARIMENS İdarəetmə sistemi',
    dashboard: 'Admin paneli',

    description:
      'Platformanın statistikasını və istifadəçilərini idarə et.',

    refresh: 'Yenilə',

    totalUsers: 'Bütün istifadəçilər',
    totalAdmins: 'Administratorlar',
    regularUsers: 'Adi istifadəçilər',

    statsError: 'Statistik məlumatlar yüklənmədi.',

    usersManagement: 'İstifadəçilərin idarə olunması',

    usersDescription:
      'Platformada qeydiyyatdan keçmiş istifadəçilər',

    searchPlaceholder: 'Ad və ya email üzrə axtar...',
    searchLabel: 'İstifadəçi axtarışı',

    usersLoading: 'İstifadəçilər yüklənir...',

    usersError:
      'İstifadəçilər yüklənərkən xəta baş verdi.',

    id: 'ID',
    user: 'İstifadəçi',
    email: 'Email',
    role: 'Rol',
    registrationDate: 'Qeydiyyat tarixi',
    actions: 'Əməliyyatlar',

    noUsers: 'İstifadəçi tapılmadı.',

    admin: 'Admin',
    regularUser: 'İstifadəçi',

    ownAccount: 'Öz hesabınız',

    waiting: 'Gözləyin...',
    makeUser: 'İstifadəçi et',
    makeAdmin: 'Admin et',

    deleting: 'Silinir...',
    delete: 'Sil',

    displayedUsers: 'Göstərilən istifadəçilər',

    roleSuccess: 'İstifadəçinin rolu uğurla dəyişdirildi.',

    roleError:
      'İstifadəçinin rolu dəyişdirilərkən xəta baş verdi.',

    deleteSuccess: 'İstifadəçi uğurla silindi.',

    deleteError: 'İstifadəçi silinərkən xəta baş verdi.',

    confirmRole: (name: string, role: string) =>
      `${name} adlı istifadəçinin rolunu ${role} olaraq dəyişmək istəyirsiniz?`,

    confirmDelete: (name: string, email: string) =>
      `${name} adlı istifadəçini silmək istəyirsiniz?\n\nEmail: ${email}\n\nDiqqət! Bu əməliyyat geri qaytarıla bilməz.`,

    deleteLabel: (name: string) =>
      `${name} adlı istifadəçini sil`,
  },

  en: {
    badge: 'CLARIMENS Management System',
    dashboard: 'Admin Dashboard',

    description:
      'Manage platform statistics and users.',

    refresh: 'Refresh',

    totalUsers: 'All users',
    totalAdmins: 'Administrators',
    regularUsers: 'Regular users',

    statsError: 'Failed to load statistics.',

    usersManagement: 'User management',

    usersDescription:
      'Users registered on the platform',

    searchPlaceholder: 'Search by name or email...',
    searchLabel: 'Search users',

    usersLoading: 'Loading users...',

    usersError:
      'An error occurred while loading users.',

    id: 'ID',
    user: 'User',
    email: 'Email',
    role: 'Role',
    registrationDate: 'Registration date',
    actions: 'Actions',

    noUsers: 'No users found.',

    admin: 'Admin',
    regularUser: 'User',

    ownAccount: 'Your own account',

    waiting: 'Please wait...',
    makeUser: 'Make user',
    makeAdmin: 'Make admin',

    deleting: 'Deleting...',
    delete: 'Delete',

    displayedUsers: 'Displayed users',

    roleSuccess: 'User role updated successfully.',

    roleError:
      'An error occurred while updating the user role.',

    deleteSuccess: 'User deleted successfully.',

    deleteError:
      'An error occurred while deleting the user.',

    confirmRole: (name: string, role: string) =>
      `Do you want to change the role of ${name} to ${role}?`,

    confirmDelete: (name: string, email: string) =>
      `Do you want to delete ${name}?\n\nEmail: ${email}\n\nWarning! This action cannot be undone.`,

    deleteLabel: (name: string) =>
      `Delete user ${name}`,
  },

  ru: {
    badge: 'Система управления CLARIMENS',
    dashboard: 'Панель администратора',

    description:
      'Управляйте статистикой платформы и пользователями.',

    refresh: 'Обновить',

    totalUsers: 'Все пользователи',
    totalAdmins: 'Администраторы',
    regularUsers: 'Обычные пользователи',

    statsError: 'Не удалось загрузить статистику.',

    usersManagement: 'Управление пользователями',

    usersDescription:
      'Пользователи, зарегистрированные на платформе',

    searchPlaceholder: 'Поиск по имени или почте...',
    searchLabel: 'Поиск пользователей',

    usersLoading: 'Загрузка пользователей...',

    usersError:
      'Произошла ошибка при загрузке пользователей.',

    id: 'ID',
    user: 'Пользователь',
    email: 'Электронная почта',
    role: 'Роль',
    registrationDate: 'Дата регистрации',
    actions: 'Действия',

    noUsers: 'Пользователи не найдены.',

    admin: 'Администратор',
    regularUser: 'Пользователь',

    ownAccount: 'Ваш аккаунт',

    waiting: 'Подождите...',
    makeUser: 'Сделать пользователем',
    makeAdmin: 'Сделать администратором',

    deleting: 'Удаление...',
    delete: 'Удалить',

    displayedUsers: 'Показано пользователей',

    roleSuccess: 'Роль пользователя успешно изменена.',

    roleError:
      'Произошла ошибка при изменении роли пользователя.',

    deleteSuccess: 'Пользователь успешно удалён.',

    deleteError:
      'Произошла ошибка при удалении пользователя.',

    confirmRole: (name: string, role: string) =>
      `Вы хотите изменить роль пользователя ${name} на «${role}»?`,

    confirmDelete: (name: string, email: string) =>
      `Вы хотите удалить пользователя ${name}?\n\nЭлектронная почта: ${email}\n\nВнимание! Это действие нельзя отменить.`,

    deleteLabel: (name: string) =>
      `Удалить пользователя ${name}`,
  },
}

type SuccessMessage =
  | ''
  | 'roleSuccess'
  | 'deleteSuccess'

type ErrorMessage =
  | ''
  | 'roleError'
  | 'deleteError'

function Admin() {
  const { i18n } = useTranslation()

  const language =
    i18n.language === 'en'
      ? 'en'
      : i18n.language === 'ru'
        ? 'ru'
        : 'az'

  const text = adminTranslations[language]

  const dateLocale =
    language === 'en'
      ? 'en-GB'
      : language === 'ru'
        ? 'ru-RU'
        : 'az-AZ'

  const [search, setSearch] = useState('')

  const [successMessage, setSuccessMessage] =
    useState<SuccessMessage>('')

  const [errorMessage, setErrorMessage] =
    useState<ErrorMessage>('')

  const [updatingUserId, setUpdatingUserId] =
    useState<number | null>(null)

  const [deletingUserId, setDeletingUserId] =
    useState<number | null>(null)

  // Cari administrator

  const currentUser = useSelector(
    (state: RootState) => state.auth.user
  )

  // RTK Query — istifadəçilər

  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
    isFetching: usersFetching,
    refetch: refetchUsers,
  } = useGetAdminUsersQuery()

  // RTK Query — statistika

  const {
    data: statsData,
    isLoading: statsLoading,
    isError: statsError,
    isFetching: statsFetching,
    refetch: refetchStats,
  } = useGetAdminStatsQuery()

  // RTK Query — rol dəyişdirmə

  const [updateUserRole, { isLoading: roleUpdating }] =
    useUpdateUserRoleMutation()

  // RTK Query — istifadəçinin silinməsi

  const [deleteUser, { isLoading: userDeleting }] =
    useDeleteUserMutation()

  const users = usersData?.users ?? []

  const stats = statsData?.stats

  const operationInProgress =
    roleUpdating ||
    userDeleting ||
    updatingUserId !== null ||
    deletingUserId !== null

  // Ad və email üzrə axtarış

  const filteredUsers = users.filter((user) => {
    const searchValue = search.trim().toLowerCase()

    return (
      user.name.toLowerCase().includes(searchValue) ||
      user.email.toLowerCase().includes(searchValue)
    )
  })

  // Məlumatların yenilənməsi

  const handleRefresh = () => {
    refetchUsers()
    refetchStats()
  }

  // ==========================================
  // İSTİFADƏÇİNİN ROLUNUN DƏYİŞDİRİLMƏSİ
  // ==========================================

  const handleRoleChange = async (user: User) => {
    if (
      !currentUser ||
      currentUser.role !== 'admin' ||
      user.id === currentUser.id ||
      operationInProgress
    ) {
      return
    }

    const newRole =
      user.role === 'admin' ? 'user' : 'admin'

    const translatedRole =
      newRole === 'admin'
        ? text.admin
        : text.regularUser

    const confirmed = window.confirm(
      text.confirmRole(user.name, translatedRole)
    )

    if (!confirmed) {
      return
    }

    setSuccessMessage('')
    setErrorMessage('')
    setUpdatingUserId(user.id)

    try {
      await updateUserRole({
        id: user.id,
        role: newRole,
      }).unwrap()

      setSuccessMessage('roleSuccess')

    } catch {
      setErrorMessage('roleError')

    } finally {
      setUpdatingUserId(null)
    }
  }

  // ==========================================
  // İSTİFADƏÇİNİN SİLİNMƏSİ
  // ==========================================

  const handleDeleteUser = async (user: User) => {
    if (
      !currentUser ||
      currentUser.role !== 'admin' ||
      user.id === currentUser.id ||
      operationInProgress
    ) {
      return
    }

    const confirmed = window.confirm(
      text.confirmDelete(user.name, user.email)
    )

    if (!confirmed) {
      return
    }

    setSuccessMessage('')
    setErrorMessage('')
    setDeletingUserId(user.id)

    try {
      await deleteUser(user.id).unwrap()

      setSuccessMessage('deleteSuccess')

    } catch {
      setErrorMessage('deleteError')

    } finally {
      setDeletingUserId(null)
    }
  }

  // ==========================================
  // STATİSTİK KARTLAR
  // ==========================================

  const cards = [
    {
      title: text.totalUsers,
      value: stats?.total_users,
      icon: Users,
      color: 'text-sky-400',
      background: 'bg-sky-500/10',
    },

    {
      title: text.totalAdmins,
      value: stats?.total_admins,
      icon: ShieldCheck,
      color: 'text-orange-400',
      background: 'bg-orange-500/10',
    },

    {
      title: text.regularUsers,
      value: stats?.regular_users,
      icon: UserRound,
      color: 'text-emerald-400',
      background: 'bg-emerald-500/10',
    },
  ]

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-8">

      <div className="mx-auto max-w-7xl">

        {/* DASHBOARD BAŞLIĞI */}

        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">

          <div>

            <div className="mb-3 flex items-center gap-2 text-sm text-orange-400">

              <LayoutDashboard size={18} />

              {text.badge}

            </div>

            <h1 className="text-3xl font-bold text-white sm:text-4xl">

              {text.dashboard}

            </h1>

            <p className="mt-3 text-slate-400">

              {text.description}

            </p>

          </div>

          <button
            onClick={handleRefresh}
            disabled={
              usersFetching ||
              statsFetching ||
              operationInProgress
            }
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 transition hover:border-sky-500 hover:text-sky-400 disabled:opacity-50"
          >

            <RefreshCw
              size={18}
              className={
                usersFetching || statsFetching
                  ? 'animate-spin'
                  : ''
              }
            />

            {text.refresh}

          </button>

        </div>

        {/* UĞURLU ƏMƏLİYYAT MESAJI */}

        {successMessage && (

          <div
            role="status"
            className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400"
          >

            <CheckCircle2 size={22} />

            {text[successMessage]}

          </div>

        )}

        {/* XƏTA MESAJI */}

        {errorMessage && (

          <div
            role="alert"
            className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
          >

            <AlertCircle size={22} />

            {text[errorMessage]}

          </div>

        )}

        {/* STATİSTİK KARTLAR */}

        {statsError ? (

          <div className="mb-8 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-red-400">

            <AlertCircle size={22} />

            {text.statsError}

          </div>

        ) : (

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">

            {cards.map((card) => {
              const Icon = card.icon

              return (

                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-600"
                >

                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${card.background} ${card.color}`}
                  >

                    <Icon size={28} />

                  </div>

                  <p className="text-sm text-slate-400">

                    {card.title}

                  </p>

                  <h2 className="mt-3 text-4xl font-bold">

                    {statsLoading
                      ? '...'
                      : card.value ?? '—'}

                  </h2>

                </div>

              )
            })}

          </div>

        )}

        {/* İSTİFADƏÇİLƏRİN İDARƏ OLUNMASI */}

        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-800 p-6">

            <div>

              <h2 className="text-xl font-bold">

                {text.usersManagement}

              </h2>

              <p className="mt-2 text-sm text-slate-400">

                {text.usersDescription}

              </p>

            </div>

            {/* AXTARIŞ */}

            <div className="relative w-full sm:w-80">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder={text.searchPlaceholder}
                aria-label={text.searchLabel}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-sky-500"
              />

            </div>

          </div>

          {/* LOADING */}

          {usersLoading ? (

            <div className="flex items-center justify-center gap-3 p-16 text-sky-400">

              <LoaderCircle className="animate-spin" />

              {text.usersLoading}

            </div>

          ) : usersError ? (

            <div className="flex items-center justify-center gap-3 p-16 text-red-400">

              <AlertCircle />

              {text.usersError}

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1050px] text-left">

                <thead className="bg-slate-950/60 text-sm text-slate-400">

                  <tr>

                    <th className="px-6 py-4">
                      {text.id}
                    </th>

                    <th className="px-6 py-4">
                      {text.user}
                    </th>

                    <th className="px-6 py-4">
                      {text.email}
                    </th>

                    <th className="px-6 py-4">
                      {text.role}
                    </th>

                    <th className="px-6 py-4">
                      {text.registrationDate}
                    </th>

                    <th className="px-6 py-4">
                      {text.actions}
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredUsers.length === 0 ? (

                    <tr>

                      <td
                        colSpan={6}
                        className="p-12 text-center text-slate-400"
                      >

                        {text.noUsers}

                      </td>

                    </tr>

                  ) : (

                    filteredUsers.map((user) => (

                      <tr
                        key={user.id}
                        className="border-t border-slate-800 transition hover:bg-slate-800/50"
                      >

                        <td className="px-6 py-5 text-slate-400">

                          #{user.id}

                        </td>

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-3">

                            <div
                              translate="no"
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/20 font-bold text-violet-400"
                            >

                              {user.name.charAt(0).toUpperCase()}

                            </div>

                            <span
                              translate="no"
                              className="font-medium"
                            >

                              {user.name}

                            </span>

                          </div>

                        </td>

                        <td
                          translate="no"
                          className="px-6 py-5 text-sm text-slate-400"
                        >

                          {user.email}

                        </td>

                        <td className="px-6 py-5">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              user.role === 'admin'
                                ? 'bg-orange-500/15 text-orange-400'
                                : 'bg-sky-500/15 text-sky-400'
                            }`}
                          >

                            {user.role === 'admin'
                              ? text.admin
                              : text.regularUser}

                          </span>

                        </td>

                        <td className="px-6 py-5 text-sm text-slate-400">

                          {new Date(
                            user.created_at
                          ).toLocaleDateString(dateLocale)}

                        </td>

                        {/* ƏMƏLİYYAT DÜYMƏLƏRİ */}

                        <td className="px-6 py-5">

                          {currentUser?.id === user.id ? (

                            <span className="whitespace-nowrap text-xs text-slate-500">

                              {text.ownAccount}

                            </span>

                          ) : (

                            <div className="flex flex-wrap items-center gap-2">

                              {/* ROL DƏYİŞDİRMƏ */}

                              <button
                                onClick={() =>
                                  handleRoleChange(user)
                                }
                                disabled={
                                  !currentUser ||
                                  currentUser.role !== 'admin' ||
                                  operationInProgress ||
                                  usersFetching ||
                                  statsFetching
                                }
                                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                  user.role === 'admin'
                                    ? 'border-sky-500/30 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20'
                                    : 'border-orange-500/30 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20'
                                }`}
                              >

                                {updatingUserId === user.id ? (

                                  <LoaderCircle
                                    size={15}
                                    className="animate-spin"
                                  />

                                ) : user.role === 'admin' ? (

                                  <UserRound size={15} />

                                ) : (

                                  <ShieldCheck size={15} />

                                )}

                                {updatingUserId === user.id
                                  ? text.waiting
                                  : user.role === 'admin'
                                    ? text.makeUser
                                    : text.makeAdmin}

                              </button>

                              {/* İSTİFADƏÇİNİ SİL */}

                              <button
                                onClick={() =>
                                  handleDeleteUser(user)
                                }
                                disabled={
                                  !currentUser ||
                                  currentUser.role !== 'admin' ||
                                  operationInProgress ||
                                  usersFetching ||
                                  statsFetching
                                }
                                aria-label={
                                  text.deleteLabel(user.name)
                                }
                                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:border-red-500/60 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                              >

                                {deletingUserId === user.id ? (

                                  <LoaderCircle
                                    size={15}
                                    className="animate-spin"
                                  />

                                ) : (

                                  <Trash2 size={15} />

                                )}

                                {deletingUserId === user.id
                                  ? text.deleting
                                  : text.delete}

                              </button>

                            </div>

                          )}

                        </td>

                      </tr>

                    ))

                  )}

                </tbody>

              </table>

            </div>

          )}

          {/* CƏDVƏLİN AŞAĞI HİSSƏSİ */}

          {!usersLoading && !usersError && (

            <div className="border-t border-slate-800 p-5 text-sm text-slate-400">

              {text.displayedUsers}: {filteredUsers.length} / {users.length}

            </div>

          )}

        </section>

        {/* KATEQORİYALARIN İDARƏ OLUNMASI */}

        <AdminCategories />

        {/* MƏQALƏLƏRİN İDARƏ OLUNMASI */}

        <AdminArticles />

        {/* KNOWHUB İDARƏETMƏSİ */}

        <AdminCommunity />

        <footer className="mt-10 text-center text-sm text-slate-600">

          © {new Date().getFullYear()}{' '}

          <span translate="no">CLARIMENS</span>

          {' — '}

          {text.dashboard}

        </footer>

      </div>

    </main>
  )
}

export default Admin