"use client"

import { ColumnDef } from "@tanstack/react-table"
import {staffType} from "@/lib/schema/profile.ts";


export const STAFF_COLS: ColumnDef<staffType>[] = [
    {
        accessorKey: "name_of_dist_team",
        header: "Name",
    },
    {
        accessorKey: "designation",
        header: "Designation",
    },
    {
        accessorKey: "contact_no",
        header: "Contact No.",
    },
    {
        accessorKey: "nature_of_job",
        header: "Nature Of Job",
    },
]
