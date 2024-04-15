import {ColumnDef} from "@tanstack/react-table";
import React, {SetStateAction, useEffect, useMemo, useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {Input} from "@/components/ui/input.tsx";
import {MdDelete} from "react-icons/md";
import {fetchBankProfile} from "@/lib/schema/profile.ts";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import ProposedOrderService from "@/services/orders/proposed-orders.service.tsx";

const useBanksColumns=(banksState:fetchBankProfile[]|undefined,setBankState:React.Dispatch<SetStateAction<fetchBankProfile[]|undefined>>)=>{
    const BANK_COLS: ColumnDef<fetchBankProfile>[] = useMemo(()=>{
        return [
            {
                accessorKey: "BANK_NAME",
                header:"Bank Name",
                cell: ({ getValue, row: { index }, column, table }) => {
                    const initialValue = getValue()
                    const {useFetchGetBankDetails}=ProposedOrderService();
                    const {data:bankData}=useFetchGetBankDetails();
                    const {userRole}=useUserStore();
                    const {id}= column;
                    const onBlur = (value:string) => {
                        table.options.meta?.updateData(index, id, value)
                    }
                    return(
                        <Select defaultValue={initialValue as string}  onValueChange={(e)=>{
                            onBlur(e);
                        }}  disabled={userRole===USER_ROLES.ADMIN}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Bank" />
                            </SelectTrigger>
                            <SelectContent>
                                {bankData?.data?.map((el,index)=>{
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
                accessorKey: "BRANCH_NAME",
                header:"Branch Name",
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
                            placeholder={"Branch Name"}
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
                accessorKey: "CITY",
                header:"City",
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
                            placeholder={"City"}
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
                accessorKey: "ACCOUNT_NUMBER",
                header:"Account Number",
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
                            className={"min-w-[175px]"}
                            placeholder={"Account Number"}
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
                accessorKey: "actions",
                header: "Actions",
                cell: ({row}) => {
                    const dataCopy = banksState?[...banksState]:[];
                    dataCopy.splice(row.index, 1);
                    return(
                        <div className={"flex items-center gap-2"}>
                            <MdDelete size={20} className={"cursor-pointer"} onClick={()=>setBankState(dataCopy)}>Remove</MdDelete>
                        </div>
                    )
                },
            },
        ]
    },[banksState])

    return BANK_COLS;
}
export default useBanksColumns;