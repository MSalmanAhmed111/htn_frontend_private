"use client"
import { ColumnDef } from "@tanstack/react-table"
import {Button} from "@/components/ui/button.tsx";
import {proposedOrderType} from "@/lib/schema/proposed-order.ts";
import Moment from "react-moment";
import moment from 'moment';
import {useNavigate} from "react-router-dom";

export const PROPOSED_ORDER_COLS: ColumnDef<proposedOrderType>[] = [
    {
        accessorKey: "TRN_DATE",
      header:"TRN Date",
        cell: ({row}) => {
            return(
                <>
                    {!row.original.TRN_DATE&&<p>-</p>}
                    {row.original.TRN_DATE&&<Moment date={row.original.TRN_DATE} format={"MM/DD/YYYY"}/>}
                </>
            )
        },
    },
    {
        accessorKey: "DUE_DATE",
      header:"Due Date",
        cell: ({row}) => {
            return(
                <>
                    {!row.original.DUE_DATE&&<p>-</p>}
                    {row.original.DUE_DATE&&<Moment date={row.original.DUE_DATE} format={"MM/DD/YYYY"}/>}
                </>
            )
        },
    },
    {
        accessorKey: "CONFIRM_DATE",
        header:"Confirmation Date",
        cell: ({row}) => {
            return(
                <>
                    {!row.original.CONFIRM_DATE&&<p>-</p>}
                    {row.original.CONFIRM_DATE&&<Moment date={row.original.CONFIRM_DATE} format={"MM/DD/YYYY"}/>}
                </>
            )
        },
    },
    {
        accessorKey: "DIFF",
       header:"Difference",
        cell: ({row}) => {
            const startMoment = moment(row.original.DUE_DATE);
            const endMoment = moment(row.original.CONFIRM_DATE);
            const diffInDays = endMoment.diff(startMoment, 'days');
            return(
                <>
                    {(isNaN(diffInDays))&&<p>-</p>}
                    {!isNaN(diffInDays)&&<p>{diffInDays}</p>}
                </>
            )
        },
    },
    {
        accessorKey: "YEAR",
       header:"Year"
    },
    {
        accessorKey: "MON",
        header:"Month"

    },
    {
        accessorKey: "SEQ_ID",
       header:"Order"

    },
    {
        accessorKey: "DIST",
        header:"Distributor"

    },
    {
        accessorKey: "actions",
        header: "Actions",
        cell: ({row}) => {
            const navigate=useNavigate();
            return(
                <Button onClick={()=>navigate("/orders/proposed-orders-detail",{state:row.original})} className={"text-white"}>View</Button>
            )
        },

    },
]
