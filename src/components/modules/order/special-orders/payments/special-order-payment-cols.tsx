
"use client"
import { ColumnDef } from "@tanstack/react-table"
import {proposedOrderPaymentDetailsType} from "@/lib/schema/proposed-order.ts";
import {useUserStore} from "@/store/user.store.ts";
import {useEffect, useState} from "react";
import {USER_ROLES} from "@/lib/enums";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import ProposedOrderService from "@/services/orders/proposed-orders.service.tsx";
import {Input} from "@/components/ui/input.tsx";
import {NON_BANK_PAYMENTS} from "@/lib/constants";

export const SPECIAL_ORDER_PAYMENT_COLS: ColumnDef<proposedOrderPaymentDetailsType>[] = [
    {
        accessorKey: "PAYMENT_MODE",
        header:"Payment Mode",
        cell: ({ getValue, row: { index }, column, table }) => {
            const initialValue = getValue()
            const {userRole}=useUserStore();
            const {useFetchOrderPayments}=ProposedOrderService()
            const {data:paymentData}=useFetchOrderPayments();

            const {id}= column;
            const [_, setValue] = useState(initialValue)
            const onBlur = (value:string) => {
                table.options.meta?.updateData(index, id, value)
            }
            useEffect(() => {
                setValue(initialValue)
            }, [initialValue])
            return(
                <Select defaultValue={initialValue as string}  onValueChange={(e)=>{
                    setValue(e);
                    onBlur(e);
                }}  disabled={userRole===USER_ROLES.ADMIN}>
                        <SelectTrigger>
                            <SelectValue placeholder="Payment Mode" />
                        </SelectTrigger>
                    <SelectContent>
                        {paymentData?.data?.map((el,index)=>{
                            return(
                                <SelectItem key={index} value={el.PAY_ID}>{el.PAY_DESC}</SelectItem>
                            )
                        })}
                    </SelectContent>
                </Select>
            )
        },
        footer: () => {
            return(
                <p>Total</p>
            )
        },
    },
    {
        accessorKey: "BANK_NAME",
        header:"Bank Name",
        cell: ({ getValue, row: { index,original }, column, table }) => {
            const initialValue = getValue()
            const {useFetchGetBankDetails}=ProposedOrderService();
            const {data:bankData}=useFetchGetBankDetails();
            console.log(bankData);
            const {userRole}=useUserStore();
            const {id}= column;
            const [_, setValue] = useState(initialValue)
            const onBlur = (value:string) => {
                table.options.meta?.updateData(index, id, value)
            }
            useEffect(() => {
                setValue(initialValue)
            }, [initialValue])
            return(
                <Select  defaultValue={initialValue as string}  onValueChange={(e)=>{
                    setValue(e);
                    onBlur(e);
                }}  disabled={userRole===USER_ROLES.ADMIN||NON_BANK_PAYMENTS.includes(original.PAYMENT_MODE)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Bank" />
                    </SelectTrigger>
                    <SelectContent>
                        {bankData?.data.map((el,index)=>{
                            return(
                                <SelectItem key={index} value={el.BANK_NAME}>{el.BANK_NAME}</SelectItem>
                            )
                        })}
                    </SelectContent>
                </Select>
            )
        },
    },
    {
        accessorKey: "DEPOSIT_SLIP",
        header:"Reference/Deposit Slip",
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
                    placeholder={"Deposit Slip"}
                    disabled={userRole===USER_ROLES.ADMIN}
                    value={value as string}
                    onChange={e => setValue(e.target.value)}
                    onBlur={onBlur}
                    type={"text"}
                />
            )
        },
    },
    {
        accessorKey: "AMOUNT",
        header:"Pay Amount",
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
                    placeholder={"Amount"}
                    disabled={userRole===USER_ROLES.ADMIN}
                    value={value as string}
                    onChange={e => setValue(e.target.value)}
                    onBlur={onBlur}
                    type={"number"}
                />
            )
        },
        footer: ({ table }) => {
            return(
                <p>
                    {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('AMOUNT')), 0).toLocaleString()}
                </p>
            )
        }
    },
    {
        accessorKey: "actions",
        header: "Payslip",
        cell: ({row}) => {
            console.log(row.original,"orignal row")
            return(
                <div>
                    {/*<ViewPaymentImage id={row.original.ID}/>*/}
                </div>
            )
        },

    },
]
