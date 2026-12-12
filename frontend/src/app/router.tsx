import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import UnauthorizedPage from "../pages/UnauthorizedPage";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import GuestRoute from "../features/auth/components/GuestRoute";

import BookingPage from "../features/bookings/pages/BookingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },

  // Guest routes
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },

  // Customer routes
  {
    element: <ProtectedRoute allowedRoles={["customer"]} />,
    children: [
      {
        path: "/booking",
        element: <BookingPage />,
      },
    ],
  },

  // Barber routes
  {
    element: <ProtectedRoute allowedRoles={["barber"]} />,
    children: [
      // بعداً پنل آرایشگر را اضافه می‌کنیم.
    ],
  },

  // Admin routes
  {
    element: <ProtectedRoute allowedRoles={["admin"]} />,
    children: [
      // بعداً پنل ادمین را اضافه می‌کنیم.
    ],
  },

  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
]);