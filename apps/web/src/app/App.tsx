import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Toaster } from "@/shared/components/ui/sonner";
import { AdminLayout } from "@/app/layouts/AdminLayout";
import { Home } from "@/features/public/pages/home";
import { Login } from "@/features/auth/pages/login";
import { Dashboard } from "@/features/dashboard/pages/dashboard";
import { Services } from "@/features/services/pages/services";
import { Jobs } from "@/features/jobs/pages/jobs";
import { Inquiries } from "@/features/inquiries/pages/inquiries";
import { Settings } from "@/features/settings/pages/settings";
import {
  clearAuthToken,
  clearStoredUser,
  getAuthToken,
  getStoredUser,
  logout,
  setAuthToken,
  setStoredUser,
} from "@/shared/services/api";
import type { AdminUser } from "@/shared/types";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getAuthToken()));
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() => getStoredUser());
  const isHandlingAuthError = useRef(false);

  useEffect(() => {
    function handleAuthError() {
      if (isHandlingAuthError.current) return;
      isHandlingAuthError.current = true;

      logout().finally(() => {
        clearAuthToken();
        clearStoredUser();
        setCurrentUser(null);
        setIsAuthenticated(false);
        isHandlingAuthError.current = false;
      });
    }
    window.addEventListener("jws:auth-error", handleAuthError);
    return () => window.removeEventListener("jws:auth-error", handleAuthError);
  }, []);

  const handleLogout = () => {
    logout();
    clearAuthToken();
    clearStoredUser();
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/admin/login"
          element={
            isAuthenticated ? (
              <Navigate to="/admin" replace />
            ) : (
              <Login
                onLogin={(token, user) => {
                  setAuthToken(token);
                  setStoredUser(user);
                  setCurrentUser(user);
                  setIsAuthenticated(true);
                }}
              />
            )
          }
        />
        <Route
          path="/admin"
          element={
            isAuthenticated ? (
              <AdminLayout currentUser={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="inquiries" element={<Inquiries />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
