import DashboardPage from "@/pages/dashboard";

import { ROUTE_PATHS } from "./route-paths";
import {LoginPage} from "@/pages/auth/login-page.tsx";
import ProfilePage from "@/pages/profile";
import DistributorPage from "@/pages/setup/distributor";
import CompanyPage from "@/pages/company";
import ProductPage from "@/pages/setup/products";
import CategoryPage from "@/pages/setup/category";
import DocumentsPage from "@/pages/order/documents";
import CompanySelect from "@/pages/auth/company-select.tsx";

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
        title: "Profile",
        path: ROUTE_PATHS.USER_PROFILE_PAGE,
        element: <ProfilePage/>,
    },
    {
        title: "Documents Page",
        path: ROUTE_PATHS.DOWNLOAD_DOCUMENTS,
        element: <DocumentsPage/>,
    },
    {
        title: "Company Select Page",
        path: ROUTE_PATHS.COMPANY_SELECT,
        element: <CompanySelect/>,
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
        title: "Company",
        path: ROUTE_PATHS.COMPANY,
        element: <CompanyPage />,
    },
    {
        title: "Profile",
        path: ROUTE_PATHS.USER_PROFILE_PAGE,
        element: <ProfilePage/>,
    },
    {
        title: "Product Page",
        path: ROUTE_PATHS.PRODUCT,
        element: <ProductPage/>,
    },
    {
        title: "Category Page",
        path: ROUTE_PATHS.CATEGORY,
        element: <CategoryPage/>,
    },
    {
        title: "Documents Page",
        path: ROUTE_PATHS.DOWNLOAD_DOCUMENTS,
        element: <DocumentsPage/>,
    },
    {
        title: "Company Select Page",
        path: ROUTE_PATHS.COMPANY_SELECT,
        element: <CompanySelect/>,
    },
];
