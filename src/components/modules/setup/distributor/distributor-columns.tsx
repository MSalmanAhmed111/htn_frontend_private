"use client"

import { ColumnDef } from "@tanstack/react-table"
import {distributorType} from "@/lib/schema/distributor.ts";


export const DISTRIBUTOR_COLS: ColumnDef<distributorType>[] = [
    {
        accessorKey: "CODE",
        header: "Distributor Code",
    },
    {
        accessorKey: "NAME",
        header: "Distributor Name",
    },
    {
        accessorKey: "DIST_TYPE",
        header: "Distributor Type",
        cell:({row})=>{
            return <p>{row.original.DIST_TYPE??"COMMERCIAL"}</p>
        }
    },
    {
        accessorKey: "ADVANCE_TAX",
        header: "Advance Tax",
    },
    {
        accessorKey: "USER_ID",
        header: "User Id",
    },
]
