"use client"

import { ColumnDef } from "@tanstack/react-table"
import {distributorType} from "@/lib/schema/distributor.ts";
import {useEffect, useState} from "react";
import {Input} from "@/components/ui/input.tsx";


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
    {
        accessorKey: "FST_ORDR_DURATION",
        header:"First Order Duration",
        cell: ({ getValue, row: { index }, column, table }) => {
            const initialValue = getValue()
            const {id}= column;
            const [value, setValue] = useState(initialValue)
            const onBlur = () => {
                table.options.meta?.updateData(index, id, value)
            }
            useEffect(() => {
                setValue(initialValue)
            }, [initialValue])
            return(
                <Input
                    className={"min-w-[30px]"}
                    placeholder={"Days"}
                    value={value as string}
                    onChange={e => {
                        setValue(Number(e.target.value))
                    }}
                    onBlur={onBlur}
                    type={"number"}
                />
            )
        },
    },
    {
        accessorKey: "SCND_ORDR_DURATION",
        header:"Second Order Duration",
        cell: ({ getValue, row: { index }, column, table }) => {
            const initialValue = getValue()
            const {id}= column;
            const [value, setValue] = useState(initialValue)
            const onBlur = () => {
                table.options.meta?.updateData(index, id, value)
            }
            useEffect(() => {
                setValue(initialValue)
            }, [initialValue])
            return(
                <Input
                    className={"min-w-[30px]"}
                    placeholder={"Days"}
                    value={value as string}
                    type={"number"}
                    onChange={e => {
                        setValue(Number(e.target.value))
                    }}
                    onBlur={onBlur}
                />
            )
        },
    },
]
