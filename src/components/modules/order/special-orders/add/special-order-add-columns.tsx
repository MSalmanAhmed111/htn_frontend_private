"use client"
import { ColumnDef } from "@tanstack/react-table";
import {useUserStore} from "@/store/user.store.ts";
import {useEffect, useState} from "react";
import {Input} from "@/components/ui/input.tsx";
import {USER_ROLES} from "@/lib/enums";
import {specialProductsType} from "@/lib/schema/special-order.ts";
export const ADD_SPECIAL_ORDER_COLS: ColumnDef<specialProductsType>[] = [
    {
        accessorKey: "PRODUCT_NAME",
        id: "PRODUCT_NAME",
        header:"Product",
        footer: () => {
            return(
                <p>Total</p>
            )
        },
    },
    {
        accessorKey: "RATE",
        header:"Net Price",
        cell:({row})=>{
            return  <p>{Number(row.original.RATE).toLocaleString()}</p>
        }
    },
    {
        accessorKey: "ORD_QTY",
        header:"Quantity In Pack",
        cell: ({ getValue, row: { index }, column, table }) => {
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
                    min={0}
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
        accessorKey: "VALUE",
        header:"Value",
        cell:({row})=>{
            return  <p>{Number(row.original.VALUE).toLocaleString()}</p>
        }
    },
    {
        accessorKey: "SALESTAXPER",
        header:"GST",
        cell:({row})=>{
            return  <p>{Number(row.original.SALESTAXPER).toLocaleString()}</p>
        }
    },
    {
        accessorKey: "GST_VALUE",
        header:"GST Value",
        cell:({row})=>{
            const totalValue=Number(row.original.VALUE);
            const tgst=(totalValue/100)*Number(row.original.SALESTAXPER);
            return  <p>{Number(tgst).toLocaleString()}</p>
        }
    },
    {
        accessorKey: "ADDSURC",
        header:"Add Tax%",
    },
    {
        accessorKey: "ADDSURC_VALUE",
        header:"Add Tax Value",
        cell:({row})=>{
            return(
                <p>{(Number(row.original.ADDSURC)*Number(row.original.VALUE)/100).toLocaleString()}</p>
            )
        }
    },
    {
        accessorKey: "ADV_TAX_PER",
        header:"Adv Tax%",
        cell:({row})=>{
            return (
                <p>{Number(row?.original?.ADV_TAX_PER)?.toLocaleString()??"-"}</p>
            )
        }
    },
    {
        accessorKey: "ADV_TAX_AMOUNT",
        header:"Adv Amount",
        cell:({row})=>{
            return (
                <p>{Number(row?.original?.ADV_TAX_AMOUNT)?.toLocaleString()??"-"}</p>
            )
        }
    },
    {
        accessorKey: "TOT_VALUE",
       header:"Net Value",
        cell:({row})=>{
            return (
                <p>{Number(row?.original?.TOT_VALUE)?.toLocaleString()??"-"}</p>
            )
        },
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('TOT_VALUE')), 0).toLocaleString()}
                </p>
            )
        },

    },
]
