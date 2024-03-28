"use client"
import { ColumnDef } from "@tanstack/react-table"
import {orderProductsType} from "@/lib/schema/proposed-order.ts";
import {Input} from "@/components/ui/input.tsx";

export const PROPOSED_ORDER_DETAILS_COLS: ColumnDef<orderProductsType>[] = [
    {
        accessorKey: "NAME",
        header:"Product"
    },
    {
        accessorKey: "PACK_SIZE",
        header:"Pack Size"
    },
    {
        accessorKey: "MSTR_CRTN",
       header:"Master Carton"
    },
    {
        accessorKey: "ORD_QTY",
       header:"Order Quantity",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('ORD_QTY')), 0).toFixed(2)}
                </p>
            )
        }

    },
    {
        accessorKey: "VALUE",
        header:"Order Value",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('VALUE')), 0).toFixed(2)}
                </p>
            )
        },
    },
    {
        accessorKey: "ORDR_BY_DIST_QTY",
        header: "Dist",
        cell: () => {
            return(
                <Input/>
            )
        },
    },
    {
        accessorKey: "DSIT_ORDR_VALUE",
       header:"Order Value By Dist",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('DSIT_ORDR_VALUE')), 0).toFixed(2)}
                </p>
            )
        },
    },
    {
        accessorKey: "TOT_VALUE",
       header:"Net Value",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('TOT_VALUE')), 0).toFixed(2)}
                </p>
            )
        },

    },
    {
        accessorKey: "ADV_TAX_AMOUNT",
       header:"Tax"

    },
]
