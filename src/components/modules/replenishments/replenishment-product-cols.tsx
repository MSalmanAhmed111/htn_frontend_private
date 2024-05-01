


import { ColumnDef } from "@tanstack/react-table"
import Moment from "react-moment";
import {replenishmentType} from "@/lib/schema/replenishments.ts";
import {NavLink} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
export const REPLENISHMENT_PRODUCT_COLS: ColumnDef<replenishmentType>[] = [
    {
        accessorKey: "fst_ord_qty",
        header:"First Order Qty",
        cell: ({row}) => {
            return(
                <>
                    {row.original.fst_ord_qty.toLocaleString()}
                </>
            )
        },
    },
    {
        accessorKey: "fst_ord_val",
        header:"First Order Value",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.fst_ord_val.toLocaleString())}
                </>
            )
        },
    },
    {
        accessorKey: "sec_ord_qty",
        header:"Second Order Qty",
        cell: ({row}) => {
            return(
                <>
                    {row.original.sec_ord_qty.toLocaleString()}
                </>
            )
        },
    },
    {
        accessorKey: "sec_ord_val",
        header:"Second Order Value",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.sec_ord_val.toLocaleString())}
                </>
            )
        },
    },
    {
        accessorKey: "REP_DATE",
        header:"Replenishment Date",
        cell: ({row}) => {
            return(
                <>
                    <Moment date={row.original.REP_DATE} format={"MM/DD/YYYY"}></Moment>
                </>
            )
        },
    },
    {
        accessorKey: "actions",
        header: "Subcategories",
        cell: () => {
            return (
                <NavLink to={ROUTE_PATHS.DISTRIBUTOR_REPLENISHMENTS} className={"text-primary"}>View</NavLink>
            )
        },
    }
]
