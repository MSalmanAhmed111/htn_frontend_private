"use client"

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    useReactTable, SortingState, getSortedRowModel, RowData,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx"
import React, {useState, useEffect, useRef, useCallback, SetStateAction} from "react";
import {DataTableViewOptions} from "@/components/common/data-table/data-table-column-toggle.tsx";
import {Button} from "@/components/ui/button.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import ProfileService from "@/services/profile.service.tsx";
import {businessTurnover, businessTurnoverSchema} from "@/lib/schema/profile.ts";
import TokenService from "@/services/token.service.ts";
import {useProfileStore} from "@/store/profile.store.ts";
import {toast} from "sonner";
import {fromZodError} from "zod-validation-error";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    setData:React.Dispatch<SetStateAction<businessTurnover[]|undefined>>;
}

declare module '@tanstack/react-table' {
    interface TableMeta<TData extends RowData> {
        updateData: (rowIndex: number, columnId: string, value: unknown) => void
    }
}

function useSkipper() {
    const shouldSkipRef = useRef(true)
    const shouldSkip = shouldSkipRef.current

    // Wrap a function with this to skip a pagination reset temporarily
    const skip = useCallback(() => {
        shouldSkipRef.current = false
    }, [])

    useEffect(() => {
        shouldSkipRef.current = true
    })
    return [shouldSkip, skip] as const
}
export function BusinessTurnoverDataTable<TData, TValue>({
                                                                  columns,
                                                                  data,
                                                                  setData
                                                              }: DataTableProps<TData, TValue>) {

    // const [orderData,setOrderData]=useState(data);
    const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper()
    const [globalFilter,setGlobalFilter]=useState("")
    const [sorting, setSorting] = useState<SortingState>([])
    const table = useReactTable({
        data,
        onGlobalFilterChange: setGlobalFilter,
        getFilteredRowModel: getFilteredRowModel(),
        columns,
        getCoreRowModel: getCoreRowModel(),
        // getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        getSortedRowModel: getSortedRowModel(),
        defaultColumn:{
            size:5,
            minSize:5,
            maxSize:40
        },
        state:{
            globalFilter,
            sorting,
        },
        autoResetPageIndex,
        meta: {
            updateData: (rowIndex, columnId, value) => {
                // Skip page index reset until after next rerender
                skipAutoResetPageIndex()
                setData(old =>
                    old?.map((row, index) => {
                        if (index === rowIndex) {
                            return {
                                ...old[rowIndex]!,
                                [columnId]: value,
                            }
                        }
                        return row
                    })
                )
            },
        },
    })

    const {useHandleCreateBusinessTurnover}=ProfileService();
    const {mutate:handleSaveTurnover,isPending:isHandleSaveTurnoverPending,isSuccess}=useHandleCreateBusinessTurnover();
    const appendRow=()=>{
        setData([...data as businessTurnover[],{sales: [
                {
                    year:2021,
                    sale:0
                },
                {
                    year:2022,
                    sale:0
                },
                {
                    year:2023,
                    sale:0
                },
                {
                    year:2024,
                    sale:0
                },
                {
                    year:2025,
                    sale:0
                },
                {
                    year:2026,
                    sale:0
                }
            ],startup_date:"",company_name:""}])
    }
    const {userRole}=useUserStore();
    const {step,setStep}=useProfileStore();
    useEffect(() => {
        if(!isHandleSaveTurnoverPending&&isSuccess){
            setStep(step+1);
        }
    }, [isHandleSaveTurnoverPending,isSuccess]);
    return (
        <div>
            <div className={"mb-2"}>
                <DataTableViewOptions table={table}/>
            </div>
            {userRole === USER_ROLES.DISTRIBUTOR && <Button className={"text-white mb-2"} onClick={() => appendRow()}>
                Add
            </Button>}
            <div className="rounded-md">
                <Table className={"bg-white"}>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                                      key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead
                                            className={"px-4 py-4 font-medium text-black dark:text-white pl-4 xl:pl-2"}
                                            key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell
                                            className={" border-b border-[#eee] text-zinc-900 font-[500]  px-4 py-5 pl-4 dark:border-strokedark xl:pl-2"}
                                            key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className={"flex mt-4 items-center gap-2"}>
                <button
                    onClick={() => setStep(step - 1)}
                    className="flex justify-center rounded bg-zinc-900 text-white border border-black px-6 py-2 font-medium  hover:bg-opacity-90"
                    type="button"
                >
                    Back
                </button>
                <Button onClick={() => {
                    const payload={
                        userID: TokenService.getUser()?.data.userID || "",
                        comp_code: TokenService.getCompany()?.COMP_CODE || "002",
                        data: data?.map((el: any) => {
                            return {
                                company_name: el.company_name,
                                startup_date: el.startup_date,
                                sales: [
                                    {
                                        year: 2021,
                                        sale: Number(el["2021"]) ?? 0
                                    },
                                    {
                                        year: 2022,
                                        sale: Number(el["2022"]) ?? 0
                                    },
                                    {
                                        year: 2023,
                                        sale: Number(el["2023"]) ?? 0
                                    },
                                    {
                                        year: 2024,
                                        sale: Number(el["2024"]) ?? 0
                                    },
                                    {
                                        year: 2025,
                                        sale: Number(el["2025"]) ?? 0
                                    },
                                    {
                                        year: 2026,
                                        sale: Number(el["2026"]) ?? 0
                                    }
                                ]
                            }
                        })
                    }
                    if(userRole===USER_ROLES.ADMIN) {
                        setStep(step+1);
                        return;
                    }
                    const parsedData = businessTurnoverSchema.safeParse(payload);
                    if (parsedData.success) {
                        handleSaveTurnover(payload);
                    } else {
                        const err=fromZodError(parsedData.error)
                        toast.error(err.toString())
                    }

                }} className={"text-white"}>
                    {isHandleSaveTurnoverPending ? <DefaultLoader/> : "Next"}
                </Button>
            </div>
        </div>
    )
}
