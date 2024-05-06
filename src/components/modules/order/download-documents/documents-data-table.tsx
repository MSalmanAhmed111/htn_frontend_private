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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx"
import React, {SetStateAction, useEffect, useState} from "react";
import {DataTablePagination} from "@/components/common/data-table/data-table-pagination.tsx";
// import {DataTableViewOptions} from "@/components/common/data-table/data-table-column-toggle.tsx";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
}



export function DocumentsDataTable<TData, TValue>({
                                             columns,
                                             data,
    docType,
    setDocType
                                         }: DataTableProps<TData, TValue>&{docType:string;setDocType:React.Dispatch<SetStateAction<string>>
}) {
    // const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    //     []
    // )
    const [globalFilter,setGlobalFilter]=useState("")
    const [sorting, setSorting] = useState<SortingState>([])
    const [visibleCols,setVisibleCols]=useState(
        {
            INVOICE_DATE:docType==="INVOICE",
            FROM:docType==="DISPATCH"||docType==="LEDGER",
            TO:docType==="DISPATCH"||docType==="LEDGER",
            STATUS:docType!=="DISPATCH",
            INVOICE_NO:docType==="INVOICE",
            DOC_NUMBER:docType==="INVOICE"
        }
    );
    useEffect(() => {
        setVisibleCols({
            INVOICE_DATE:docType==="INVOICE",
            FROM:docType==="DISPATCH"||docType==="LEDGER",
            TO:docType==="DISPATCH"||docType==="LEDGER",
            STATUS:docType!=="DISPATCH",
            INVOICE_NO:docType==="INVOICE",
            DOC_NUMBER:docType==="INVOICE"
        })
    }, [docType]);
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
            columnVisibility:visibleCols,
        }
    })
    return (
        <div>
        <div className="flex gap-2 items-center  py-4">
            <Input
                placeholder="Search..."
                value={globalFilter}
                onChange={(event) =>
                    setGlobalFilter(event.target.value)
                }
                className="max-w-sm"
            />
            <Select onValueChange={(e)=>setDocType(e)} value={docType}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Doc Type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="INVOICE">INVOICE</SelectItem>
                    <SelectItem value="LEDGER">LEDGER</SelectItem>
                    <SelectItem value="DISPATCH">DISPATCH REPORT</SelectItem>
                    <SelectItem value="PENDING REPORT">PENDING REPORT</SelectItem>
                    <SelectItem value="CREDIT NUMBER">CREDIT NUMBER</SelectItem>
                    <SelectItem value="SALES CERTIFICATE">SALES CERTIFICATE</SelectItem>
                    <SelectItem value="ANNOUNCEMENT">ANNOUNCEMENTS</SelectItem>
                    <SelectItem value="TAX EXEMPTION">TAX EXEMPTION CERTIFICATE</SelectItem>
                </SelectContent>
            </Select>
        </div>
            {/*<div className={"mb-2"}>*/}
            {/*    <DataTableViewOptions table={table}/>*/}
            {/*</div>*/}
    <div className="rounded-md">
        <Table className={"bg-white"}>
            <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                              key={headerGroup.id}>
                        {headerGroup.headers.map((header) => {
                                return (
                                    <TableHead className={"px-4 py-4 font-medium text-black dark:text-white xl:pl-6"} key={header.id}>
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
                                    <TableCell className={"border-b border-[#eee] text-zinc-900 font-[500]  px-4 py-5 pl-6 dark:border-strokedark xl:pl-6"} key={cell.id}>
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
        </div>
    )
}
