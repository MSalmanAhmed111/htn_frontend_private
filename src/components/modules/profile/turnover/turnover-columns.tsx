
import {ColumnDef} from "@tanstack/react-table";
import React, {SetStateAction, useEffect, useMemo, useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {Input} from "@/components/ui/input.tsx";
import {MdDelete} from "react-icons/md";
import {businessTurnover} from "@/lib/schema/profile.ts";

const useTurnoverColumns=(turnoverState:businessTurnover[]|undefined,setTurnoverState:React.Dispatch<SetStateAction<businessTurnover[]|undefined>>)=>{
    const TURNOVER_COLS: ColumnDef<businessTurnover>[] = useMemo(()=>{
        return [
            {
                accessorKey: "company_name",
                header:"Company Name",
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
                            className={"min-w-[120px]"}
                            placeholder={"Company Name"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as string}
                            onChange={e => setValue(e.target.value)}
                            onBlur={onBlur}
                            type={"text"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "startup_date",
                header:"Startup Date",
                cell: ({ getValue, row: { index }, column, table }) => {
                    const initial=getValue() as string;
                    const initialValue = initial?.substring(0,10)||""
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
                            placeholder={"Company Name"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as string}
                            onChange={e => setValue(e.target.value)}
                            onBlur={onBlur}
                            type={"date"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "2021",
                header:"Sales 2021",
                cell: ({ getValue,row: { index,original }, column, table }) => {
                    const initialValue = getValue()??original.sales[0].sale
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
                            placeholder={"2021"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as number}
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "2022",
                header:"Sales 2022",
                cell: ({ getValue,row: { index,original }, column, table }) => {
                    const initialValue = getValue()??original.sales[1].sale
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
                            placeholder={"2022"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as number}
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "2023",
                header:"Sales 2023",
                cell: ({ getValue, row: { index,original }, column, table }) => {
                    const initialValue = getValue()??original.sales[2].sale;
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
                            placeholder={"2023"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as number}
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "2024",
                header:"Sales 2024",
                cell: ({ getValue,row: { index,original }, column, table }) => {
                    const initialValue = getValue()??original.sales[3].sale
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
                            placeholder={"2024"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as number}
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "2025",
                header:"Sales 2025",
                cell: ({ getValue, row: { index,original }, column, table }) => {
                    const initialValue = getValue()??original.sales[4].sale;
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
                            placeholder={"2025"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as number}
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "2026",
                header:"Sales 2026",
                cell: ({getValue, row: { original,index }, column, table }) => {
                    const initialValue = getValue()??original.sales[5].sale;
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
                            placeholder={"2026"}
                            disabled={userRole===USER_ROLES.ADMIN}
                            value={value as number}
                            onChange={e => setValue(Number(e.target.value))}
                            onBlur={onBlur}
                            type={"number"}
                            min={0}
                        />
                    )
                },
            },
            {
                accessorKey: "actions",
                header: "Actions",
                cell: ({row}) => {
                    const dataCopy = turnoverState?[...turnoverState]:[];
                    dataCopy.splice(row.index, 1);
                    return(
                        <div className={"flex items-center gap-2"}>
                            <MdDelete size={20} className={"cursor-pointer"} onClick={()=>setTurnoverState(dataCopy)}>Remove</MdDelete>
                        </div>
                    )
                },
            },
        ]
    },[turnoverState])

    return TURNOVER_COLS;
}
export default useTurnoverColumns;