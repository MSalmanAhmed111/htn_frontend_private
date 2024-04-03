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
    TableCell, TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx"
import React, {useState, useEffect, useRef, useCallback, SetStateAction} from "react";
import {DataTableViewOptions} from "@/components/common/data-table/data-table-column-toggle.tsx";
import {
    proposedOrderPaymentsType,
    proposedOrderType
} from "@/lib/schema/proposed-order.ts";
import {Button} from "@/components/ui/button.tsx";
import ProposedOrderService from "@/services/proposed-orders.service.tsx";
import TokenService from "@/services/token.service.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import SpecialOrders from "@/pages/order/special-orders";
import SpecialOrdersService from "@/services/special-orders.service.tsx";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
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

export function SpecialOrderPaymentDataTable<TData, TValue>({
                                                                 columns,
    master,
                                                                 data,
                                                                 setData
                                                             }: DataTableProps<TData, TValue>&{setData:React.Dispatch<SetStateAction<proposedOrderPaymentsType[]|undefined>>;master:proposedOrderType}) {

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
        debugTable: true,
    })

    const {useHandleSaveSpecialOrder}=SpecialOrdersService();
    const {mutate:saveOrder,isPending:isSaveOrderPending}=useHandleSaveSpecialOrder();
    const appendRow=()=>{
        setData([...data,{PAY_ID:"",PAY_AMT:"0",PAY_NO:"",BANK_NAME:"",SEQ_ID:master.SEQ_ID,YEAR:master.YEAR,MON:master.MON,COMP_CODE:master.COMP_CODE,DIST:master.DIST}])
    }
    return (
        <div>
            <div className={"mb-2"}>
                <DataTableViewOptions table={table}/>
            </div>
            <Button className={"text-white mb-2"} onClick={()=>appendRow()}>
                Add
            </Button>
            <div className="rounded-md">
                <Table className={"bg-white"}>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                                      key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead  className={"px-4 py-4 font-medium text-black dark:text-white pl-4 xl:pl-6"} key={header.id}>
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
                                        <TableCell  className={" border-b border-[#eee] text-zinc-900 font-[500]  px-4 py-5 pl-4 dark:border-strokedark xl:pl-6"} key={cell.id}>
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
                    <TableFooter>
                        {table.getFooterGroups().map((footerGroup) => (
                            <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                                      key={footerGroup.id}>
                                {footerGroup.headers.map((header) => {
                                    return (
                                        <TableHead className={"px-4 py-4 font-medium text-black dark:text-white  pl-4 xl:pl-6"} key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.footer,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableFooter>
                </Table>
            </div>
            <Button onClick={()=>{
                saveOrder({
                    master:{
                        DOCNO:master.DOCNO,
                        TRN_DATE:master.TRN_DATE,
                        DIST:TokenService.getUser()?.data.code,
                        COMP_CODE:TokenService.getCompany()?.COMP_CODE,
                        REMARKS:0,
                        COMP_DESC:TokenService.getCompany()?.COMP_DESC,
                        NAME:TokenService.getUser()?.data.userID,
                        IS_DOWNLOAD:"NO"
                    },
                    payment:data
                })
            }} className={"my-4 text-white"}>
                {isSaveOrderPending?<DefaultLoader/>:"Save Changes"}
            </Button>
            {/*<div className={"mt-4"}>*/}
            {/*    <DataTablePagination table={table}/>*/}
            {/*</div>*/}
        </div>
    )
}
