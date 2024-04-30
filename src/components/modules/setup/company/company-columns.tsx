"use client"

import { ColumnDef } from "@tanstack/react-table"
import {z} from "zod";
import {companySchema} from "@/lib/schema/company.ts";
import Cookies from "js-cookie";


export const COMPANY_COLS: ColumnDef<z.infer<typeof companySchema>>[] = [
    {
        accessorKey: "COMP_CODE",
        header: "Company Code",
        cell: ({row}) => {
            return(
                <p className={"cursor-pointer text-primary underline"} onDoubleClick={()=>{
                    Cookies.set("company",JSON.stringify(row.original));
                    window.location.reload();
                }}>{row.original.COMP_CODE}</p>
            )
        },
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
