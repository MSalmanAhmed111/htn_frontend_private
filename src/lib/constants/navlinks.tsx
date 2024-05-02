import { RxDashboard } from "react-icons/rx";
import {USER_ROLES} from "@/lib/enums";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import { MdAddShoppingCart } from "react-icons/md";
import { IoCloudDownloadOutline } from "react-icons/io5";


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
                title: "Complain Categories",
            },
            {
                route: "/setup/distributor",
                title: "Distributor",
            },
            {
                route: "/setup/gen-docs",
                title: "General Documents",
            },
        ],
    },
    {
        route: "/orders",
        icon: <MdAddShoppingCart/>,
        title: "Orders",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        children: [
            {
                route: "/orders/proposed-orders",
                title: "Proposed Orders",
            },
            {
                route: ROUTE_PATHS.SPECIAL_ORDERS,
                title: "Special Orders",
            },
            // {
            //     route: "/orders/afghanistan-orders",
            //     title: "Afghanistan Orders",
            // },
        ],
    },
    {
        route: "/claim-orders",
        icon: <RxDashboard/>,
        title: "Claim Orders",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        children: [
            {
                route: ROUTE_PATHS.VIEW_CLAIMS,
                title: "Claim Orders",
            },
            {
                route: ROUTE_PATHS.VIEW_INTIMATION_CLAIMS,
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
        route: "/complaints",
        icon: <RxDashboard/>,
        title: "Complains",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        children: [
            {
                route: "/complaints/add-complaints",
                title: "Add Complains",
            },
            {
                route: ROUTE_PATHS.VIEW_COMPLAINT,
                title: "View Complains",
            },
        ],
    },
    {
        title: "Replenishments",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        route: ROUTE_PATHS.REPLENISHMENTS,
        icon: <RxDashboard/>,
    },
    {
        route: "/downloads",
        icon: <IoCloudDownloadOutline/>,
        title: "Downloads",
        roles:[USER_ROLES.ADMIN,USER_ROLES.DISTRIBUTOR],
        children: [
            {
                route:ROUTE_PATHS.DOWNLOAD_DOCUMENTS,
                title: "Download Documents",
            },

        ],
    },
];
