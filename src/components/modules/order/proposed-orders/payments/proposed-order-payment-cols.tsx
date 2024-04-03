
"use client"
import { ColumnDef } from "@tanstack/react-table"
import {proposedOrderPaymentDetailsType} from "@/lib/schema/proposed-order.ts";
import ViewPaymentImage from "@/components/modules/order/proposed-orders/payments/view-payment-image.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {useEffect, useState} from "react";
import {USER_ROLES} from "@/lib/enums";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import ProposedOrderService from "@/services/proposed-orders.service.tsx";
import {Input} from "@/components/ui/input.tsx";

export const PROPOSED_ORDER_PAYMENT_COLS: ColumnDef<proposedOrderPaymentDetailsType>[] = [
    {
        accessorKey: "PAY_ID",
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
    },
    {
        accessorKey: "BANK_NAME",
        header:"Bank Name",
        cell: ({ getValue, row: { index }, column, table }) => {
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
                    console.log(e)
                    onBlur(e);
                }}  disabled={userRole===USER_ROLES.ADMIN}>
                    <SelectTrigger>
                        <SelectValue placeholder="Bank" />
                    </SelectTrigger>
                    <SelectContent>
                        {/*{paymentData?.data?.map((el,index)=>{*/}
                        {/*    return(*/}
                        {/*        <SelectItem key={index} value={el.PAY_ID}>{el.PAY_DESC}</SelectItem>*/}
                        {/*    )*/}
                        {/*})}*/}
                        <SelectItem key={index} value={"Bank Al Habib"}>Bank Al Habib</SelectItem>
                        <SelectItem key={index} value={"Meezan Bank"}>Meezan Bank</SelectItem>
                    </SelectContent>
                </Select>
            )
        },
    },
    {
        accessorKey: "PAY_NO",
        header:"Deposit Slip",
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
        accessorKey: "PAY_AMT",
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
    },
    {
        accessorKey: "actions",
        header: "Payslip",
        cell: ({row}) => {
            console.log(row.original,"orignal row")
            return(
                <div>
                    <ViewPaymentImage id={row.original.ID}/>
                </div>
            )
        },

    },
]
