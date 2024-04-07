"use client"

import { ColumnDef } from "@tanstack/react-table"
import {productType} from "@/lib/schema/products.ts";


export const PRODUCT_COLS: ColumnDef<productType>[] = [
    {
        accessorKey: "CODE",
        header: "Product Code",
    },
    {
        accessorKey: "NAME",
        header: "Product Name",
    },
    {
        accessorKey: "CATEGORY",
        header: "Product Category",
    },
    {
        accessorKey: "DP",
        header: "DP",
        cell:({row})=>{
            return(
                <p>{Number(row.original.DP).toLocaleString()}</p>
            )
        }
    },
    {
        accessorKey: "MRP",
        header: "MRP",
        cell:({row})=>{
            return(
                <p>{Number(row.original.MRP).toLocaleString()}</p>
            )
        }
    },
    {
        accessorKey: "TP",
        header: "TP",
        cell:({row})=>{
            return(
                <p>{Number(row.original.TP).toLocaleString()}</p>
            )
        }
    },
]
