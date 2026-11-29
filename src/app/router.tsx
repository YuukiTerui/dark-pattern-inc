import { useEffect } from 'react'
import { createBrowserRouter, Navigate, Outlet, useParams } from 'react-router'
import { isLocale, LocaleProvider } from '../i18n'
import { HomePage } from './HomePage'
import { StagePage } from './StagePage'

function LocaleLayout() {
  const { locale } = useParams()
  const valid = isLocale(locale)

  useEffect(() => {
    if (valid) {
      document.documentElement.lang = locale
    }
  }, [valid, locale])

  if (!valid) {
    return <Navigate to="/" replace />
  }

  return (
    <LocaleProvider locale={locale}>
      <Outlet />
    </LocaleProvider>
  )
}

function preferredLocale() {
  return navigator.language.startsWith('ja') ? 'ja' : 'en'
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/${preferredLocale()}`} replace /> },
  {
    path: '/:locale',
    element: <LocaleLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'stages/:stageId', element: <StagePage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
