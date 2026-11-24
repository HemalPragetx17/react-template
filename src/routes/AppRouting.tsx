import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, RouterProvider, useRouteError } from "react-router-dom";
import SuspenseFallback from "../components/loader/SuspenseFallback";
import NetworkErrorPage from "../pages/auth/NetworkErrorPage";
import { registerSpaNavigate } from "../services/networkInterceptor";
import ProtectedRoute from "./ProtectedRoute";
import { Routing } from "./routing";

const Loadable = (Component: React.ComponentType) => () => {
  return (
    <Suspense fallback={<SuspenseFallback />}>
      <Component />
    </Suspense>
  );
};

const PublicLayout = lazy(() => import("../layout/PublicLayout"));
const MainLayout = lazy(() => import("../layout/MainLayout"));

const LoginLayout = lazy(() => import("../pages/auth/LoginLayout"));
const ForgotPassword = Loadable(lazy(() => import("../pages/auth/ForgotPassword")));

const Dashboard = Loadable(lazy(() => import("../pages/dashboard/Dashboard")));
const DemoFormPage = Loadable(lazy(() => import("../pages/dashboard/DemoFormPage")));
const Users = Loadable(lazy(() => import("../pages/users/Users")));
const UserDetails = Loadable(lazy(() => import("../pages/users/UserDetails")));
const TermsAndCondition = Loadable(lazy(() => import("../pages/settings/termsAndCondition/TermsAndCondition")));
const PrivacyPolicy = Loadable(lazy(() => import("../pages/settings/privacyPolicy/PrivacyPolicy")));
const AppSettings = Loadable(lazy(() => import("../pages/settings/appSettings/AppSettings")));
const UIKit = Loadable(lazy(() => import("../pages/uikit/UIKit")));

const ErrorPage = Loadable(lazy(() => import("../pages/auth/ErrorPage")));
const Error404Page = Loadable(lazy(() => import("../pages/auth/Error404Page")));
const MaintenancePage = Loadable(lazy(() => import("../pages/auth/MaintenancePage")));

const RouteErrorBoundary = () => {
  // Capture unhandled routing or dynamic chunk loading error (e.g. offline)
  useRouteError();
  return (
    <PublicLayout>
      <NetworkErrorPage />
    </PublicLayout>
  );
};

const privateRoute = (Element: any, props?: any) => {
  return <ProtectedRoute element={props ? <Element {...props} /> : <Element />} />;
};

const routes = createBrowserRouter([
  {
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: "/",
        element: <Navigate to={Routing.Login} />,
      },
      {
        path: Routing.Login,
        element: (<PublicLayout><LoginLayout variant="two-column" /></PublicLayout>),
      },
      {
        path: Routing.ForgotPassword,
        element: (<PublicLayout><ForgotPassword /></PublicLayout>),
      },
      {
        path: Routing.Dashboard,
        element: <MainLayout>{privateRoute(Dashboard)}</MainLayout>,
      },
      {
        path: Routing.DemoFormPage,
        element: <MainLayout>{privateRoute(DemoFormPage)}</MainLayout>,
      },
      {
        path: Routing.Users,
        element: <MainLayout>{privateRoute(Users)}</MainLayout>,
      },
      {
        path: Routing.UserDetails,
        element: <MainLayout>{privateRoute(UserDetails)}</MainLayout>,
      },
      {
        path: Routing.TermsAndCondition,
        element: <MainLayout>{privateRoute(TermsAndCondition)}</MainLayout>,
      },
      {
        path: Routing.PrivacyPolicy,
        element: <MainLayout>{privateRoute(PrivacyPolicy)}</MainLayout>,
      },
      {
        path: Routing.AppSettings,
        element: <MainLayout>{privateRoute(AppSettings)}</MainLayout>,
      },
      {
        path: Routing.UIKit,
        element: <MainLayout>{privateRoute(UIKit)}</MainLayout>,
      },
      {
        path: Routing.ErrorPage,
        element: (<PublicLayout><ErrorPage /></PublicLayout>),
      },
      {
        path: Routing.NetworkError,
        element: (<PublicLayout><NetworkErrorPage /></PublicLayout>),
      },
      {
        path: Routing.Maintenance,
        element: (<PublicLayout><MaintenancePage /></PublicLayout>),
      },
      {
        path: "*",
        element: (<PublicLayout><Error404Page /></PublicLayout>),
      },
    ],
  },
], {
  basename: import.meta.env.BASE_URL
});

registerSpaNavigate((to, options) => {
  routes.navigate(to, options);
});

const AppRouting = () => {
  return <RouterProvider router={routes} />;
};

export default AppRouting;
