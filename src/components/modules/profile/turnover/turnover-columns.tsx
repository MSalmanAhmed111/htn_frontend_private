"use client"

import { ColumnDef } from "@tanstack/react-table"
import {businessTurnover} from "@/lib/schema/profile.ts";


const currentYear = new Date().getFullYear();
const lastYear = currentYear - 1;
const twoYearsAgo = currentYear - 2;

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
        accessorKey: "currentSales",
        header: `Sales ${currentYear}`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[0].sale??0}</p>
            )
        },
    },
    {
        accessorKey: "lastYearSales",
        header: `Sales ${lastYear}`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[1].sale??0}</p>
            )
        },
    },
    {
        accessorKey: "twoYearsAgoSales",
        header: `Sales ${twoYearsAgo}`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[2].sale??0}</p>
            )
        },
    },
]
