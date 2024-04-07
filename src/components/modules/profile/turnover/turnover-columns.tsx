"use client"

import { ColumnDef } from "@tanstack/react-table"
import {businessTurnover} from "@/lib/schema/profile.ts";
export const TURNOVER_COLS: ColumnDef<businessTurnover>[] = [
    {
        accessorKey: "company_name",
        header: "Company Name",
    },
    {
        accessorKey: "startup_date",
        header: "Startup Date",
        cell:({row})=>{
            return <p>{row.original.startup_date.split("T")[0]}</p>
        }
    },
    {
        accessorKey: "currentSales",
        header: `Sales 2021`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[0]?.sale.toLocaleString()??0}</p>
            )
        },
    },
    {
        accessorKey: "2022sales",
        header: `Sales 2022`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[1]?.sale.toLocaleString()??0}</p>
            )
        },
    },
    {
        accessorKey: "2023sales",
        header: `Sales 2023`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[2]?.sale.toLocaleString()??0}</p>
            )
        },
    },
    {
        accessorKey: "2024sales",
        header: `Sales 2024`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[3]?.sale.toLocaleString()??0}</p>
            )
        },
    },
    {
        accessorKey: "2025sales",
        header: `Sales 2025`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[4]?.sale.toLocaleString()??0}</p>
            )
        },
    },
    {
        accessorKey: "2026sales",
        header: `Sales 2026`,
        cell: ({row}) => {
            return(
                <p>{row?.original?.sales[5]?.sale.toLocaleString()??0}</p>
            )
        },
    },
]
