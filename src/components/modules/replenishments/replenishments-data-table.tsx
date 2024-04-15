"use client"

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import React, {SetStateAction, useState} from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {MONTHS} from "@/lib/constants";
interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[];
    setMonth:React.Dispatch<SetStateAction<string>>
    setYear:React.Dispatch<SetStateAction<string>>
    month:string;
    year:string;
}

export function ReplenishmentsDataTable<TData, TValue>({
                                             columns,
                                             data,
    month,
    year,
    setYear,
    setMonth
                                         }: DataTableProps<TData, TValue>) {
    const [filtering,setFiltering]=useState("");
    const table = useReactTable({
        data,
        onGlobalFilterChange: setFiltering,
        getFilteredRowModel: getFilteredRowModel(),
        columns,
        getCoreRowModel: getCoreRowModel(),
        state:{
            globalFilter:filtering,
        }
    })

    return (
        <div>
            <div className="flex items-center gap-4 py-4">
                <Select defaultValue={month} onValueChange={(e)=>{
                    setMonth(e)
                }}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Month" />
                    </SelectTrigger>
                    <SelectContent>
                        {MONTHS.map((el,index)=>{
                            return <SelectItem key={index} value={el.number}>{el.name}</SelectItem>
                        })}
                    </SelectContent>
                </Select>
                <Select defaultValue={year} onValueChange={(e)=>{
                    setYear(e)
                }}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="21">2021</SelectItem>
                        <SelectItem value="22">2022</SelectItem>
                        <SelectItem value="23">2023</SelectItem>
                        <SelectItem value="24">2024</SelectItem>
                        <SelectItem value="25">2025</SelectItem>
                        <SelectItem value="26">2026</SelectItem>
                    </SelectContent>
                </Select>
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
        </div>
    )
}
