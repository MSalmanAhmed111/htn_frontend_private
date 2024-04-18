import {ColumnDef} from "@tanstack/react-table";
import {proposedOrderPaymentsType} from "@/lib/schema/proposed-order.ts";
import React, {SetStateAction, useEffect, useMemo, useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import ProposedOrderService from "@/services/orders/proposed-orders.service.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {USER_ROLES} from "@/lib/enums";
import {NON_BANK_PAYMENTS} from "@/lib/constants";
import {Input} from "@/components/ui/input.tsx";
import ViewPaymentImage from "@/components/modules/order/proposed-orders/payments/view-payment-image.tsx";
import {MdDelete} from "react-icons/md";

const useProposedOrderPaymentColumns=(paymentState:proposedOrderPaymentsType[]|undefined,setPaymentState:React.Dispatch<SetStateAction<proposedOrderPaymentsType[]|undefined>>)=>{
    const PROPOSED_ORDER_PAYMENT_COLS: ColumnDef<proposedOrderPaymentsType>[] = useMemo(()=>{
        return [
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
                        }}  disabled={userRole===USER_ROLES.ADMIN||NON_BANK_PAYMENTS.includes(original.PAY_ID)}>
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
                accessorKey: "PAY_NO",
                header:"Reference/Deposit Slip",
                cell: ({ getValue, row: { index,original }, column, table }) => {
                    const initialValue = getValue()
                    const {userRole}=useUserStore();
                    const {id}= column;
                    const [value, setValue] = useState(initialValue)
                    const paymentID=original.PAY_ID;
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
                            onChange={e => {
                                if(paymentID==="CN"&&!e.target.value.includes("CN")){
                                    setValue("CN"+e.target.value)
                                }
                                else if(paymentID==="TAX"&&!e.target.value.includes("CPR")){
                                    setValue("CPR"+e.target.value)
                                }
                                else{
                                    setValue(e.target.value)
                                }
                            }}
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
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                        />
                    )
                },
                footer: ({ table }) => {
                    return(
                        <p>
                            {table.getFilteredRowModel().rows.reduce((total, row) => total + Number(row.getValue('PAY_AMT')), 0).toLocaleString()}
                        </p>
                    )
                }
            },
            {
                accessorKey: "actions",
                header: "Payslip",
                cell: ({row}) => {
                    const dataCopy = paymentState?[...paymentState]:[];
                    dataCopy.splice(row.index, 1);
                    return(
                        <div className={"flex items-center gap-2"}>
                            {paymentState&&<ViewPaymentImage<proposedOrderPaymentsType> index={row.index} docType={"PORDER"} paymentState={paymentState} setPaymentState={setPaymentState} data={row.original}/>}
                            <MdDelete size={20} className={"cursor-pointer"} onClick={()=>setPaymentState(dataCopy)}>Remove</MdDelete>
                        </div>
                    )
                },
            },
        ]
    },[paymentState])

    return PROPOSED_ORDER_PAYMENT_COLS;
}
export default useProposedOrderPaymentColumns;