import { createBrowserRouter, Navigate } from "react-router"

import { AppLayout } from "@/components/layout/app-layout"
import { GuestOnly, RequireAuth } from "@/features/auth/components/route-guards"
import { ChangePasswordPage } from "@/features/auth/pages/change-password-page"
import { LoginPage } from "@/features/auth/pages/login-page"
import { CustomersPage } from "@/features/customers/pages/customers-page"
import { SearchPage } from "@/features/customers/pages/search-page"
import { TodayPage } from "@/features/home/pages/today-page"
import { MenuPage } from "@/features/menu/pages/menu-page"
import { ComingSoonPage } from "@/features/placeholder/pages/coming-soon-page"
import { ProfilePage } from "@/features/profile/pages/profile-page"

export const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    children: [{ path: "/login", element: <LoginPage /> }],
  },
  {
    element: <RequireAuth />,
    children: [
      // Full-screen pages (no tab bar). /change-password is also the forced
      // screen right after log in when must_reset is true.
      { path: "/change-password", element: <ChangePasswordPage /> },
      { path: "/profile", element: <ProfilePage /> },
      { path: "/search", element: <SearchPage /> },
      {
        element: <AppLayout />,
        children: [
          { path: "/", element: <TodayPage /> },
          { path: "/invoices", element: <ComingSoonPage title="Invoices" /> },
          { path: "/customers", element: <CustomersPage /> },
          // The middle tab was "Route" before it became the customer list.
          { path: "/route", element: <Navigate to="/customers" replace /> },
          { path: "/overdue", element: <ComingSoonPage title="Overdue" /> },
          { path: "/menu", element: <MenuPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
])
