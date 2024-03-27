"use client"

import { ColumnDef } from "@tanstack/react-table"
import {fetchBankProfile} from "@/lib/schema/profile.ts";


export const BANK_COLS: ColumnDef<fetchBankProfile>[] = [
    {
        accessorKey: "BANK_NAME",
        header: "Bank Name",
    },
    {
        accessorKey: "BRANCH_NAME",
        header: "Branch Name",
    },
    {
        accessorKey: "city",
        header: "CITY",
    },
    {
        accessorKey: "ACCOUNT_NUMBER",
        header: "Account Number",
    },
]
