import React, { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from "react";
import { createBrowserRouter, Navigate, RouterProvider, useRouteError } from "react-router-dom";
import SuspenseFallback from "../components/loader/SuspenseFallback";
import ErrorBoundaryPage from "../pages/auth/ErrorBoundaryPage";
import store from "../store/store";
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

const privateRoute = (Element: any, props?: any) => {
  return <ProtectedRoute element={props ? <Element {...props} /> : <Element />} />;
};

const RootRedirect = () => {
  const state = store?.getState();
  const isAuthenticated = Boolean(
    state?.UserData?.accessToken && state?.UserData?.email
  );
  return <Navigate to={isAuthenticated ? Routing.Dashboard : Routing.Login} replace />;
};

const RouteErrorBoundary = () => {
  const error = useRouteError() as Error | undefined;
  const isChunkError = Boolean(
    error?.message?.includes("Failed to fetch dynamically imported module") ||
    error?.message?.includes("Importing a module script failed")
  );

  React.useEffect(() => {
    if (!isChunkError) return;
    try {
      const hasReloaded = sessionStorage.getItem("chunk_reload_attempted");
      if (!hasReloaded) {
        sessionStorage.setItem("chunk_reload_attempted", "1");
        window.location.reload();
      }
    } catch { }
  }, [isChunkError]);

  return <ErrorBoundaryPage error={error} />;
};

const routes = createBrowserRouter([
  {
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: "/",
        element: <RootRedirect />,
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

class RootErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("RootErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorBoundaryPage
          error={this.state.error}
          onReset={() => {
            this.setState({ hasError: false, error: null });
            window.location.reload();
          }}
        />
      );
    }
    return this.props.children;
  }
}

const AppRouting = () => {
  return (
    <RootErrorBoundary>
      <RouterProvider router={routes} />
    </RootErrorBoundary>
  );
};


export default AppRouting;
