import { Suspense } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import PageLoader from '@/components/shared/page-loader'

export const RootLayout = () => (
  <Suspense fallback={<PageLoader />}>
    <ScrollRestoration />
    <Outlet />
  </Suspense>
)
