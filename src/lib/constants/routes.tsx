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
import ActivityLogPage from "@/pages/activity-logs";
import AddComplaint from "@/pages/complaint/add-complaint.tsx";
import ViewAllClaims from "@/pages/claims/view-all-claims.tsx";
import AddClaimForm from "@/pages/claims/add-claim-form.tsx";
import AddIntimationClaimForm from "@/pages/intimation-claims/add-intimation-claim-form.tsx";
import ViewAllIntimationClaims from "@/pages/intimation-claims/view-all-intimation-claims.tsx";
import ProfileVerifyPage from "@/pages/auth/profile-verify.tsx";
import DrugLicenseVerify from "@/pages/auth/drug-license-verify.tsx";
import PendingPage from "@/pages/auth/pending.tsx";
import SpecialOrders from "@/pages/order/special-orders";
import SpecialOrderDetailsPage from "@/pages/order/special-orders/details";
import AddSpecialOrder from "@/pages/order/special-orders/add-special-order.tsx";
import Replenishments from "@/pages/replenishments";
import ViewComplaintsPage from "@/pages/complaint/view-complaints.tsx";
import GeneralDocUpload from "@/pages/setup/uploads/general-doc-upload.tsx";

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

export const UNVERIFIED_ROUTES: RouteShape[] = [
    {
        title: "Profile Verify",
        path: ROUTE_PATHS.PROFILE_VERIFY,
        element: <ProfileVerifyPage />,
    },
    {
        title: "License Verify",
        path: ROUTE_PATHS.LICENSE_VERIFY,
        element: <DrugLicenseVerify />,
    },
    {
        title: "Pending",
        path: ROUTE_PATHS.PENDING,
        element: <PendingPage />,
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
    {
        title: "Add Complaint",
        path: ROUTE_PATHS.ADD_COMPLAINT,
        element: <AddComplaint/>,
    },
    {
        title: "View Claims",
        path: ROUTE_PATHS.VIEW_CLAIMS,
        element: <ViewAllClaims/>,
    },
    {
        title: "Add Claims",
        path: ROUTE_PATHS.ADD_CLAIMS,
        element: <AddClaimForm/>,
    },
    {
        title: "Add Intimation Claims",
        path: ROUTE_PATHS.ADD_INTIMATION_CLAIMS,
        element: <AddIntimationClaimForm/>,
    },
    {
        title: "View Intimation Claims",
        path: ROUTE_PATHS.VIEW_INTIMATION_CLAIMS,
        element: <ViewAllIntimationClaims/>,
    },
    {
        title: "Special Orders",
        path: ROUTE_PATHS.SPECIAL_ORDERS,
        element: <SpecialOrders/>,
    },
    {
        title: "Special Orders Details",
        path: ROUTE_PATHS.SPECIAL_ORDERS_DETAIL,
        element: <SpecialOrderDetailsPage/>,
    },
    {
        title: "Special Orders ADD",
        path: ROUTE_PATHS.SPECIAL_ORDERS_ADD,
        element: <AddSpecialOrder/>,
    },
    {
        title: "General Documents",
        path: ROUTE_PATHS.GENERAL_DOCS,
        element: <GeneralDocUpload/>,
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
    {
        title: "Add Complaint",
        path: ROUTE_PATHS.ADD_COMPLAINT,
        element: <AddComplaint/>,
    },
    {
        title: "View Claims",
        path: ROUTE_PATHS.VIEW_CLAIMS,
        element: <ViewAllClaims/>,
    },
    {
        title: "Add Claims",
        path: ROUTE_PATHS.ADD_CLAIMS,
        element: <AddClaimForm/>,
    },
    {
        title: "Add Intimation Claims",
        path: ROUTE_PATHS.ADD_INTIMATION_CLAIMS,
        element: <AddIntimationClaimForm/>,
    },
    {
        title: "View Intimation Claims",
        path: ROUTE_PATHS.VIEW_INTIMATION_CLAIMS,
        element: <ViewAllIntimationClaims/>,
    },
    {
        title: "Special Orders",
        path: ROUTE_PATHS.SPECIAL_ORDERS,
        element: <SpecialOrders/>,
    },
    {
        title: "Special Orders Details",
        path: ROUTE_PATHS.SPECIAL_ORDERS_DETAIL,
        element: <SpecialOrderDetailsPage/>,
    },
    {
        title: "Special Orders ADD",
        path: ROUTE_PATHS.SPECIAL_ORDERS_ADD,
        element: <AddSpecialOrder/>,
    },
    {
        title: "Replenishments",
        path: ROUTE_PATHS.REPLENISHMENTS,
        element: <Replenishments/>,
    },
    {
        title: "View Complaints",
        path: ROUTE_PATHS.VIEW_COMPLAINT,
        element: <ViewComplaintsPage/>,
    },
    {
        title: "General Documents",
        path: ROUTE_PATHS.GENERAL_DOCS,
        element: <GeneralDocUpload/>,
    },
];
