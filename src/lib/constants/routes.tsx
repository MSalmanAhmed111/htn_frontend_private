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
import ProposedOrders from "@/pages/order/proposed-orders";
import ProposedOrderDetailsPage from "@/pages/order/proposed-orders/details";
import AddDrugLicenseForm from "@/pages/drug-license";
import ViewAllDrugLicense from "@/pages/drug-license/view-all-drug-license.tsx";
import ActivityLogPage from "@/pages/logs";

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
    {
        title: "Proposed Orders",
        path: ROUTE_PATHS.PROPOSED_ORDERS,
        element: <ProposedOrders/>,
    },
    {
        title: "Proposed Orders Details",
        path: ROUTE_PATHS.PROPOSED_ORDERS_DETAIL,
        element: <ProposedOrderDetailsPage/>,
    },
    {
        title: "Drug License",
        path: ROUTE_PATHS.DRUG_LICENSE,
        element: <ViewAllDrugLicense/>,
    },
    {
        title: "Add Drug License",
        path: ROUTE_PATHS.ADD_DRUG_LICENSE,
        element: <AddDrugLicenseForm/>,
    },
    {
        title: "Logs Page",
        path: ROUTE_PATHS.LOGS,
        element: <ActivityLogPage/>,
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
    {
        title: "Proposed Orders",
        path: ROUTE_PATHS.PROPOSED_ORDERS,
        element: <ProposedOrders/>,
    },
    {
        title: "Proposed Orders Details",
        path: ROUTE_PATHS.PROPOSED_ORDERS_DETAIL,
        element: <ProposedOrderDetailsPage/>,
    },
    {
        title: "Drug License",
        path: ROUTE_PATHS.DRUG_LICENSE,
        element: <ViewAllDrugLicense/>,
    },
    {
        title: "Add Drug License",
        path: ROUTE_PATHS.ADD_DRUG_LICENSE,
        element: <AddDrugLicenseForm/>,
    },
    {
        title: "Logs Page",
        path: ROUTE_PATHS.LOGS,
        element: <ActivityLogPage/>,
    },
];
