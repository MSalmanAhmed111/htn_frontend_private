import { RxDashboard } from "react-icons/rx";
import {USER_ROLES} from "@/lib/enums";

export const ROUTES = [
    {
        title: "Dashboard",
        route: "/dashboard",
        icon: <RxDashboard/>,
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR]
    },
    {
        route: "/setup",
        icon: <RxDashboard/>,
        title: "Setup",
        roles:[USER_ROLES.ADMIN],
        children: [
            {
                route: "/setup/company",
                title: "Company",
            },
            {
                route: "/setup/products",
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
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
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
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        children: [
            {
                route: "/claim-orders/claim",
                title: "Claim Orders",
            },
            {
                route: "/claim-orders/imitation",
                title: "Intimation Of Claims",
            },
        ],
    },
    {
        route: "/general",
        icon: <RxDashboard/>,
        title: "General",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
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
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        icon: <RxDashboard/>,
    },
    {
        title: "Replinishment",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        route: "/replinishment",
        icon: <RxDashboard/>,
    },
];
