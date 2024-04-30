
import { ROUTE_PATHS } from "./route-paths";
import React from "react";
import ClaimDetailsPage from "@/pages/claims/claim-details.tsx";
const DashboardPage = React.lazy(() => import('@/pages/dashboard'));
const LoginPage = React.lazy(() => import('@/pages/auth/login-page'));
const ProfilePage = React.lazy(() => import('@/pages/profile'));
const DistributorPage = React.lazy(() => import('@/pages/setup/distributor'));
const CompanyPage = React.lazy(() => import('@/pages/company'));
const ProductPage = React.lazy(() => import('@/pages/setup/products'));
const CategoryPage = React.lazy(() => import('@/pages/setup/category'));
const DocumentsPage = React.lazy(() => import('@/pages/order/documents'));
const CompanySelect = React.lazy(() => import('@/pages/auth/company-select.tsx'));
const ProposedOrders = React.lazy(() => import('@/pages/order/proposed-orders'));
const ProposedOrderDetailsPage = React.lazy(() => import('@/pages/order/proposed-orders/details'));
const AddDrugLicenseForm = React.lazy(() => import('@/pages/drug-license'));
const ViewAllDrugLicense = React.lazy(() => import('@/pages/drug-license/view-all-drug-license.tsx'));
const ActivityLogPage = React.lazy(() => import('@/pages/activity-logs'));
const AddComplaint = React.lazy(() => import('@/pages/complaint/add-complaint.tsx'));
const ViewAllClaims = React.lazy(() => import('@/pages/claims/view-all-claims.tsx'));
const AddClaimForm = React.lazy(() => import('@/pages/claims/add-claim-form.tsx'));
const AddIntimationClaimForm = React.lazy(() => import('@/pages/intimation-claims/add-intimation-claim-form.tsx'));
const ViewAllIntimationClaims = React.lazy(() => import('@/pages/intimation-claims/view-all-intimation-claims.tsx'));
const ProfileVerifyPage = React.lazy(() => import('@/pages/auth/profile-verify.tsx'));
const DrugLicenseVerify = React.lazy(() => import('@/pages/auth/drug-license-verify.tsx'));
const PendingPage = React.lazy(() => import('@/pages/auth/pending.tsx'));
const SpecialOrders = React.lazy(() => import('@/pages/order/special-orders'));
const SpecialOrderDetailsPage = React.lazy(() => import('@/pages/order/special-orders/details'));
const AddSpecialOrder = React.lazy(() => import('@/pages/order/special-orders/add-special-order.tsx'));
const Replenishments = React.lazy(() => import('@/pages/replenishments'));
const ViewComplaintsPage = React.lazy(() => import('@/pages/complaint/view-complaints.tsx'));
const GeneralDocUpload = React.lazy(() => import('@/pages/setup/uploads/general-doc-upload.tsx'));
const DistributorReplenishments = React.lazy(() => import('@/pages/replenishments/distributor-replenishments.tsx'));
const ProductReplenishments = React.lazy(() => import('@/pages/replenishments/product-replenishments.tsx'));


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
    {
        title: "Claim Details",
        path: ROUTE_PATHS.CLAIM_DETAILS,
        element: <ClaimDetailsPage/>,
    },
    {
        title: "Replenishments",
        path: ROUTE_PATHS.REPLENISHMENTS,
        element: <Replenishments/>,
    },
    {
        title: "Distributor Replenishments",
        path: ROUTE_PATHS.DISTRIBUTOR_REPLENISHMENTS,
        element: <DistributorReplenishments/>,
    },
    {
        title: "Product Replenishments",
        path: ROUTE_PATHS.PRODUCT_REPLENISHMENTS,
        element: <ProductReplenishments/>,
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
    {
        title: "Claim Details",
        path: ROUTE_PATHS.CLAIM_DETAILS,
        element: <ClaimDetailsPage/>,
    },
    {
        title: "Distributor Replenishments",
        path: ROUTE_PATHS.DISTRIBUTOR_REPLENISHMENTS,
        element: <DistributorReplenishments/>,
    },
    {
        title: "Product Replenishments",
        path: ROUTE_PATHS.PRODUCT_REPLENISHMENTS,
        element: <ProductReplenishments/>,
    },
];
