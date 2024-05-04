
import { ColumnDef } from "@tanstack/react-table"
import {replenishmentProductDetailsType} from "@/lib/schema/replenishments.ts";
import {NavLink} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import Moment from "react-moment";
export const REPLENISHMENTS_DIST_COLS: ColumnDef<replenishmentProductDetailsType>[] = [
    {
        accessorKey: "REP_DATE",
        header:"Rep Date",
        cell: ({row}) => {
            return(
                <Moment date={row.original.REP_DATE} format={"MM/DD/YYYY"}></Moment>
            )
        },

    },
    {
        accessorKey: "DIST_NAME",
        header:"Distributor Name",
    },
    {
        accessorKey: "PNAME",
        header:"Product",
    },
    {
        accessorKey: "PACKSIZE",
        header:"Pack Size",
    },
    {
        accessorKey: "MSTRCARTON",
        header:"Master Carton",
    },
    {
        accessorKey: "OPENING",
        header:"Opening",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.OPENING).toLocaleString()??0}
                </>
            )
        },

    },
    {
        accessorKey: "PUR",
        header:"Pur",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.PUR).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "TOT_SALES_QTY",
        header:"Total Sales",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.TOT_SALES_QTY).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "REP_QTY",
        header:"Rep Qty",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.REP_QTY).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "REP_VALUE",
        header:"Rep Value",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.REP_VALUE).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "FST_ORD_QTY",
        header:"First Order Qty",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.FST_ORD_QTY).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "FST_ORD_VAL",
        header:"First Order Value",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.FST_ORD_VAL).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "SALESTAXVAL",
        header:"SALESTAXVAL",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.SALESTAXVAL).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "ADDSURCVAL",
        header:"ADDSURCVAL",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.ADDSURCVAL).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "ADVTAXVAL1",
        header:"ADVTAXVAL1",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.ADVTAXVAL1).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "SEC_ORD_QTY",
        header:"Second Order Qty",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.SEC_ORD_QTY).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "SEC_ORD_VAL",
        header:"Second Order Value",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.SEC_ORD_VAL).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "SALESTAXVAL2",
        header:"SALESTAXVAL2",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.SALESTAXVAL2).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "ADVTAXVAL2",
        header:"ADVTAXVAL2",
        cell: ({row}) => {
            return(
                <>
                    {Number(row.original.ADVTAXVAL2).toLocaleString()??0}
                </>
            )
        },
    },
    {
        accessorKey: "actions",
        header: "Actions",
        cell: () => {
            return (
                <NavLink to={ROUTE_PATHS.DISTRIBUTOR_REPLENISHMENTS} className={"text-primary"}>View</NavLink>
            )
        },
    }
]
