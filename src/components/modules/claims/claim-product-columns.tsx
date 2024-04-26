"use client"
import { ColumnDef } from "@tanstack/react-table"
 import {Input} from "@/components/ui/input.tsx";
import {useEffect, useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {claimProductType} from "@/lib/schema/products.ts";
export const CLAIM_PRODUCTS_COLS: ColumnDef<claimProductType>[] = [
    {
        accessorKey: "PRODUCT",
        header:"Product",
        footer: () => {
            return(
                <p>Total</p>
            )
        },
    },
    {
        accessorKey: "RATE",
        header:"Order Value",
        cell:({row})=>{
            return <p>{Number(row.original.RATE).toLocaleString()}</p>
        },
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('VALUE')), 0).toLocaleString()}
                </p>
            )
        },
    },
    {
        accessorKey: "ORD_QTY",
        header: "Dist Order Qty",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('DIST_ORDR_QTY')), 0).toLocaleString()}
                </p>
            )
        },
        cell: ({ getValue, row: { index,original }, column, table }) => {
            const initialValue = getValue()
            const {userRole}=useUserStore();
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
                    className={"min-w-[75px]"}
                    min={original.ORD_QTY}
                    disabled={userRole===USER_ROLES.ADMIN}
                    value={Number(value)}
                    onChange={e => setValue(e.target.value)}
                    onBlur={onBlur}
                    type={"number"}
                />
            )
        },
    },

    {
        accessorKey: "ORD_QTY",
        header: "Dist Order Qty",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('DIST_ORDR_QTY')), 0).toLocaleString()}
                </p>
            )
        },
        cell: ({ getValue, row: { index,original }, column, table }) => {
            const initialValue = getValue()
            const {userRole}=useUserStore();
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
                    className={"min-w-[75px]"}
                    min={original.ORD_QTY}
                    disabled={userRole===USER_ROLES.ADMIN}
                    value={Number(value)}
                    onChange={e => setValue(e.target.value)}
                    onBlur={onBlur}
                    type={"number"}
                />
            )
        },
    },
    {
        accessorKey: "INVOICE_NO",
        header: "Invoice No",
        cell: ({ getValue, row: { index,original }, column, table }) => {
            const initialValue = getValue()
            const {userRole}=useUserStore();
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
                    className={"min-w-[75px]"}
                    min={original.ORD_QTY}
                    disabled={userRole===USER_ROLES.ADMIN}
                    value={Number(value)}
                    onChange={e => setValue(e.target.value)}
                    onBlur={onBlur}
                    type={"number"}
                />
            )
        },
    },
    {
        accessorKey: "REMARKS",
        header: "Remarks",
        cell: ({ getValue, row: { index,original }, column, table }) => {
            const initialValue = getValue()
            const {userRole}=useUserStore();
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
                    className={"min-w-[75px]"}
                    min={original.ORD_QTY}
                    disabled={userRole===USER_ROLES.ADMIN}
                    value={Number(value)}
                    onChange={e => setValue(e.target.value)}
                    onBlur={onBlur}
                    type={"text"}
                />
            )
        },
    },
]
