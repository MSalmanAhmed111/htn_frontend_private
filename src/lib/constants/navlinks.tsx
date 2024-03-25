import { RxDashboard } from "react-icons/rx";

export const ROUTES = [
    {
        title: "Dashboard",
        route: "/",
        icon: <RxDashboard/>,
    },
    {
        route: "/setup",
        icon: <RxDashboard/>,
        title: "Setup",
        children: [
            {
                route: "/setup/company",
                title: "Company",
            },
            {
                route: "/setup/product",
                title: "Product",
            },
            {
                route: "/setup/category",
                title: "Category",
            },
            {
                route: "/setup/distributor",
                title: "Distributor",
            },
        ],
    },
    {
        route: "/orders",
        icon: <RxDashboard/>,
        title: "Orders",
        children: [
            {
                route: "/orders/proposed-orders",
                title: "Proposed Orders",
            },
            {
                route: "/orders/special-orders",
                title: "Special Orders",
            },
            {
                route: "/orders/afghanistan-orders",
                title: "Afghanistan Orders",
            },
            {
                route: "/orders/download-documents",
                title: "Download Documents",
            },
        ],
    },
    {
        route: "/claim-orders",
        icon: <RxDashboard/>,
        title: "Claim Orders",
        children: [
            {
                route: "/claim-orders/claim",
                title: "Claim Orders",
            },
            {
                route: "/claim-orders/imitation",
                title: "Intimation Of Claims",
            },
            {
                route: "/orders/afghanistan-orders",
                title: "Afghanistan Orders",
            },
            {
                route: "/orders/download-documents",
                title: "Download Documents",
            },
        ],
    },
    {
        route: "/general",
        icon: <RxDashboard/>,
        title: "General",
        children: [
            {
                route: "/general/profile",
                title: "Profile",
            },
            {
                route: "/general/drug-license",
                title: "Drug License",
            },
        ],
    },
    {
        title: "Complains",
        route: "/complains",
        icon: <RxDashboard/>,
    },
    {
        title: "Replinishment",
        route: "/replinishment",
        icon: <RxDashboard/>,
    },
];
