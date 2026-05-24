import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "../components/auth/ProtectedRoute.jsx";
import MainLayout from "../components/layout/MainLayout.jsx";
import AdminDashboardPage from "../pages/AdminDashboardPage.jsx";
import AdminLoginPage from "../pages/AdminLoginPage.jsx";
import CartPage from "../pages/CartPage.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import ForgotPasswordPage from "../pages/ForgotPasswordPage.jsx";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import ProductDetailsPage from "../pages/ProductDetailsPage.jsx";
import ProductsPage from "../pages/ProductsPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import WishlistPage from "../pages/WishlistPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "products/:productId", element: <ProductDetailsPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "wishlist", element: <WishlistPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "admin/login", element: <AdminLoginPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute allowedRoles={["user"]}>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute allowedRoles={["admin"]} loginPath="/admin/login">
            <AdminDashboardPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
