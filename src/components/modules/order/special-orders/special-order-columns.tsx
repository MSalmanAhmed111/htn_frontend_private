"use client"
import { ColumnDef } from "@tanstack/react-table"
import {Button} from "@/components/ui/button.tsx";
import Moment from "react-moment";
import {useNavigate} from "react-router-dom";
import {specialOrderMasterType} from "@/lib/schema/special-order.ts";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";

export const SPECIAL_ORDER_COLS: ColumnDef<specialOrderMasterType>[] = [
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
        accessorKey: "NAME",
        header:"Distributor",
    },
    {
        accessorKey: "DOCNO",
        header:"Order",
    },
    {
        accessorKey: "so_po",
        header:"SO_PO",
        cell: ({row}) => {
          return(
              <p>{row.original.so_po??"None"}</p>
          )
        },
    },
    {
        accessorKey: "APP_QTY",
        header:"Order Quantity",
    },
    {
        accessorKey: "APP_VALUE",
        header:"Order Value",
        cell: ({row}) => {
            return(
                <p>{Number(row.original.APP_VALUE).toLocaleString()}</p>
            )
        },
    },
    {
        accessorKey: "APP_PRICE",
        header:"App Price",
        cell:({row})=>{
            return(
                <p>{Number(row.original.APP_PRICE).toLocaleString()}</p>
            )
        }

    },
    {
        accessorKey: "actions",
        header: "Actions",
        cell: ({row}) => {
            const navigate=useNavigate();
            return(
                <Button onClick={()=>navigate(ROUTE_PATHS.SPECIAL_ORDERS_DETAIL,{state:row.original})} className={"text-white"}>View</Button>
            )
        },
    },
]
