"use client"

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    useReactTable, getPaginationRowModel, SortingState, getSortedRowModel,
} from "@tanstack/react-table"
import { Input } from "@/components/ui/input.tsx"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx"
import React, {SetStateAction, useCallback, useEffect, useRef, useState} from "react";
import {DataTablePagination} from "@/components/common/data-table/data-table-pagination.tsx";
import {DataTableViewOptions} from "@/components/common/data-table/data-table-column-toggle.tsx";
import {distributorType} from "@/lib/schema/distributor.ts";
import {Button} from "@/components/ui/button.tsx";
import DistributorService from "@/services/distributor.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[];
    setData:React.Dispatch<SetStateAction<distributorType[]>>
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

export function DistributorDataTable<TData, TValue>({
                                             columns,
                                             data,
    setData
                                         }: DataTableProps<TData, TValue>) {
    // const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    //     []
    // )
    const [globalFilter,setGlobalFilter]=useState("")
    const [sorting, setSorting] = useState<SortingState>([])
    const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper()
    const table = useReactTable({
        data,
        onGlobalFilterChange: setGlobalFilter,
        getFilteredRowModel: getFilteredRowModel(),
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        getSortedRowModel: getSortedRowModel(),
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
    const {useHandleUpdateDistributor}=DistributorService();
    const {mutate:updateDist,isPending:isUpdateDistPending}=useHandleUpdateDistributor();
    return (
        <div>
        <div className="flex  items-center  py-4">
            <Input
                placeholder="Search..."
                value={globalFilter}
                onChange={(event) =>
                    setGlobalFilter(event.target.value)
                }
                className="max-w-sm"
            />
        </div>
            <div className={"mb-2"}>
                <DataTableViewOptions table={table}/>
            </div>
    <div className="rounded-md">
        <Table className={"bg-white"}>
            <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                              key={headerGroup.id}>
                        {headerGroup.headers.map((header) => {
                                return (
                                    <TableHead className={"px-4 py-4 font-medium text-black dark:text-white xl:pl-11"} key={header.id}>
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
                                    <TableCell className={"border-b border-[#eee] text-zinc-900 font-[500]  px-4 py-5 pl-9 dark:border-strokedark xl:pl-11"} key={cell.id}>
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
            <div className={"mt-4"}>
                <DataTablePagination table={table}/>
            </div>
            <Button disabled={isUpdateDistPending} onClick={()=>updateDist(data as distributorType[])} className={"text-white"}>
                {isUpdateDistPending?<DefaultLoader/>:"Save Changes"}
            </Button>
        </div>
    )
}
