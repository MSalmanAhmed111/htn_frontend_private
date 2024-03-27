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
    },
    {
        accessorKey: "MRP",
        header: "MRP",
    },
    {
        accessorKey: "TP",
        header: "TP",
    },
]
