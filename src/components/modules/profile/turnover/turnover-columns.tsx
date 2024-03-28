"use client"

import { ColumnDef } from "@tanstack/react-table"
import {businessTurnover} from "@/lib/schema/profile.ts";


export const TURNOVER_COLS: ColumnDef<businessTurnover>[] = [
    {
        accessorKey: "company_name",
        header: "Company Name",
    },
    {
        accessorKey: "particulars",
        header: "Particulars",
    },
    {
        accessorKey: "startup_date",
        header: "Startup Date",
    },
    {
        accessorKey: "sales2019",
        header: "Sales 2019",
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[0].sale??0}</p>
            )
        },
    },
    {
        accessorKey: "sales2020",
        header: "Sales 2020",
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[1].sale??0}</p>
            )
        },
    },
    {
        accessorKey: "sales2021",
        header: "Sales 2021",
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[2].sale??0}</p>
            )
        },
    },
]
