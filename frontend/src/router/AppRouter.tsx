import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { ProtectedRoute } from "./ProtectedRoute";

import HomePage from "../pages/Home/HomePage";
import RequestsPage from "../pages/Requests/RequestsPage";
import RequestDetailsPage from "../pages/RequestDetails/RequestDetailsPage";
import CreateRequestPage from "../pages/CreateRequest/CreateRequestPage";
import VolunteerPage from "../pages/Volunteer/VolunteerPage";
import MapPage from "../pages/Map/MapPage";
import CommunityPage from "../pages/Community/CommunityPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import NotificationsPage from "../pages/Notifications/NotificationsPage";
import AdminPage from "../pages/Admin/AdminPage";
import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";
import OrganizationRegisterPage from "../pages/Organization/OrganizationRegisterPage";
import NotFoundPage from "../pages/Errors/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: "home", element: <HomePage /> },
      { path: "about", element: <Navigate to="/home" replace /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },

      { path: "requests", element: <RequestsPage /> },
      { path: "requests/create", element: <ProtectedRoute><CreateRequestPage /></ProtectedRoute> },
      { path: "requests/:id", element: <RequestDetailsPage /> },
      { path: "nearby", element: <MapPage /> },
      { path: "map", element: <MapPage /> },

      { path: "volunteer", element: <ProtectedRoute><VolunteerPage /></ProtectedRoute> },
      { path: "community", element: <CommunityPage /> },
      { path: "profile", element: <ProtectedRoute><ProfilePage /></ProtectedRoute> },
      { path: "settings", element: <ProtectedRoute><ProfilePage /></ProtectedRoute> },
      { path: "notifications", element: <ProtectedRoute><NotificationsPage /></ProtectedRoute> },

      { path: "organization", element: <ProtectedRoute><OrganizationRegisterPage /></ProtectedRoute> },

      {
        path: "admin",
        element: (
          <ProtectedRoute roles={["admin", "moderator"]}>
            <AdminPage />
          </ProtectedRoute>
        ),
      },

      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
