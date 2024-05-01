"use client"
import { ColumnDef } from "@tanstack/react-table"

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import {Button} from "@/components/ui/button.tsx";
import {claimSearchType} from "@/lib/schema/claims.ts";
import Moment from "react-moment";
import {Link} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
export const CLAIMS_COLS: ColumnDef<claimSearchType>[] = [
    {
        accessorKey: "NAME",
        header:"Dist",
    },
    {
        accessorKey: "TRN_DATE",
        header:"Order Date",
        cell: ({row}) => {
            return(
                <>
                    <Moment date={row.original.TRN_DATE} format={"MM/DD/YYYY"}/>
                </>
            )
        },
    },
    {
        accessorKey: "CLAIM_ORDER_NO",
        header:"Order",
    },
    {
        accessorKey: "SO_PO",
        header:"SO_PO",
    },
    {
        accessorKey: "ORD_QTY",
        header:"Order Quantity",
    },
    {
        accessorKey: "VALUE",
        header:"Order Value",
        cell: ({row}) => {
            return(
                <p>{Number(row?.original?.VALUE).toLocaleString()}</p>
            )
        },
    },
    {
        accessorKey: "APP_CLAIM_VALUE",
        header:"App Amt",
        cell: ({row}) => {
            return(
                <p>{Number(row?.original?.APP_CLAIM_VALUE).toLocaleString()}</p>
            )
        },
    },
    {
        accessorKey: "APP_CLAIM_QTY",
        header:"App Qty",
        cell: ({row}) => {
            return(
                <p>{Number(row?.original?.APP_CLAIM_QTY).toLocaleString()}</p>
            )
        },
    },
    {
        accessorKey: "REJ_CLAIM_QTY",
        header:"Rej Qty",
        cell: ({row}) => {
            return(
                <p>{Number(row?.original?.REJ_CLAIM_QTY).toLocaleString()}</p>
            )
        },
    },
    {
        accessorKey: "REJ_CLAIM_VALUE",
        header:"Rej Amt",
        cell: ({row}) => {
            return(
                <p>{Number(row?.original?.REJ_CLAIM_VALUE).toLocaleString()}</p>
            )
        },
    },
    {
        accessorKey: "actions",
        header: () => (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <p>View</p>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>You Can View Details Of The Claims</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        ),
        cell: ({row}) => {
            return(
                <Link to={`${ROUTE_PATHS.ADD_CLAIMS}?id=${row.original.TRN_NO}`}>
                    <Button className={"text-white"}>Edit</Button>
                </Link>
            )
        },
    },
]
