"use client"

import { ColumnDef } from "@tanstack/react-table"
import {z} from "zod";
import {companySchema} from "@/lib/schema/company.ts";


export const COMPANY_COLS: ColumnDef<z.infer<typeof companySchema>>[] = [
    {
        accessorKey: "COMP_CODE",
        header: "Company Code",
    },
    {
        accessorKey: "COMP_SHT_DESC",
        header: "Company Name",
    },
    {
        accessorKey: "COMP_DESC",
        header: "Company Description",
    },
]
