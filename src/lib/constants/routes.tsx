import DashboardPage from "@/pages/dashboard";

import { ROUTE_PATHS } from "./route-paths";
import {LoginPage} from "@/pages/auth/login-page.tsx";
import ProfilePage from "@/pages/profile";
import DistributorPage from "@/pages/distributor";

type RouteShape = {
    title: string;
    path: string;
    element: JSX.Element;
};

export const UNPROTECTED_ROUTES: RouteShape[] = [
    {
        title: "Login",
        path: ROUTE_PATHS.LOGIN_PAGE,
        element: <LoginPage />,
    },
];

export const DISTRIBUTOR_ROUTES: RouteShape[] = [
    {
        title: "Dashboard",
        path: ROUTE_PATHS.HOME_PAGE,
        element: <DashboardPage />,
    },
    {
        title: "Distributor",
        path: ROUTE_PATHS.DISTRIBUTOR,
        element: <DistributorPage />,
    },
    {
        title: "Profile",
        path: ROUTE_PATHS.USER_PROFILE_PAGE,
        element: <ProfilePage/>,
    },
];

export const ADMIN_ROUTES: RouteShape[] = [
    {
        title: "Dashboard",
        path: ROUTE_PATHS.HOME_PAGE,
        element: <DashboardPage />,
    },
    {
        title: "Distributor",
        path: ROUTE_PATHS.DISTRIBUTOR,
        element: <DistributorPage />,
    },
    {
        title: "Profile",
        path: ROUTE_PATHS.USER_PROFILE_PAGE,
        element: <ProfilePage/>,
    },
];
