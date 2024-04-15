"use client"
import { ColumnDef } from "@tanstack/react-table"
import {orderProductsType} from "@/lib/schema/proposed-order.ts";
import {Input} from "@/components/ui/input.tsx";
import {useEffect, useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
export const PROPOSED_ORDER_DETAILS_COLS: ColumnDef<orderProductsType>[] = [
    {
        accessorKey: "NAME",
        header:"Product",
        footer: () => {
            return(
                <p>Total</p>
            )
        },
    },
    {
        accessorKey: "PACK_SIZE",
        header:"Pack Size"
    },
    {
        accessorKey: "MSTR_CRTN",
       header:"Master Carton"
    },
    {
        accessorKey: "ORD_QTY",
       header:"Order Quantity",
        cell: ({row}) => {
         return <p>{Number(row.original.ORD_QTY)}</p>
        },
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('ORD_QTY')), 0).toLocaleString()}
                </p>
            )
        }

    },
    {
        accessorKey: "VALUE",
        header:"Order Value",
        cell:({row})=>{
          return <p>{Number(row.original.VALUE).toLocaleString()}</p>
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
        accessorKey: "DIST_ORDR_QTY",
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
        accessorKey: "DSIT_ORDR_VALUE",
       header:"Order Value By Dist",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('DSIT_ORDR_VALUE')), 0).toLocaleString()}
                </p>
            )
        },
        cell:({row})=>{
            return <p>{Number(row.original.DSIT_ORDR_VALUE).toLocaleString()}</p>
        },
    },
    {
        accessorKey: "TOT_VALUE",
       header:"Net Value",
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('TOT_VALUE')), 0).toLocaleString()}
                </p>
            )
        },
        cell:({row})=>{
            return <p>{Number(row.original.TOT_VALUE).toLocaleString()}</p>
        },

    },
    {
        accessorKey: "ADV_TAX_AMOUNT",
       header:"Tax",
        cell: ({row}) => {
            const totalValue=Number(row.original.MSTR_CRTN)*Number(row.original.DIST_ORDR_QTY)*Number(row.original.RATE);
            const tgst=(totalValue/100)*Number(row.original.SALESTAXPER);
            const tadsrc=(totalValue/100)*Number(row.original.ADDSURC);
            let tadvtax = totalValue + tgst+tadsrc;
            tadvtax=(tadvtax /100) * Number(row.original.ADV_TAX_PER);
            return(
                <Dialog>
                    <DialogTrigger className={"text-primary"}>View</DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tax Breakup</DialogTitle>
                        </DialogHeader>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Tax</TableHead>
                                    <TableHead>Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                    <TableRow>
                                        <TableCell>Sales Tax</TableCell>
                                        <TableCell className="font-medium">{tgst.toLocaleString()}</TableCell>
                                    </TableRow>
                                <TableRow>
                                    <TableCell>Add Sur Charge</TableCell>
                                    <TableCell>{tadsrc.toLocaleString()}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Advance Tax</TableCell>
                                    <TableCell>{tadvtax.toLocaleString()}</TableCell>
                                </TableRow>

                            </TableBody>
                            <TableFooter>
                                <TableRow>
                                    <TableCell>Total</TableCell>
                                    <TableCell>{(totalValue+tgst+tadsrc+tadvtax).toLocaleString()}</TableCell>
                                </TableRow>
                            </TableFooter>
                        </Table>
                    </DialogContent>
                </Dialog>
            )
        },
    },
]
