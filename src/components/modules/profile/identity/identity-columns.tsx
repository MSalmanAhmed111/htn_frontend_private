"use client"

import { ColumnDef } from "@tanstack/react-table"
import {identityData} from "@/lib/schema/profile.ts";


export const IDENTITY_COLS: ColumnDef<identityData>[] = [
    {
        accessorKey: "particulars",
        header: "Particulars",
    },
    {
        accessorKey: "numbers",
        header: "Identity No.",
    },
    {
        accessorKey: "active_from",
        header: "Active From",
    },
    {
        accessorKey: "valid_till",
        header: "Valid Till",
    },
    {
        accessorKey: "strn_id",
        header: "STRN",
    },
]
