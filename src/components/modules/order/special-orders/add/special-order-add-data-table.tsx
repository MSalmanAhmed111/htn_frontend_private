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
import {specialProductsType} from "@/lib/schema/special-order.ts";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[];
    setData:React.Dispatch<SetStateAction<specialProductsType[]>>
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

export function SpecialOrderAddDataTable<TData, TValue>({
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
                // let Total  = Rate * value;
                // let gst_total = (Total/100) * gst;
                // let add_surc_total =  (Total/100)* add_surc;
                // let adv_tax_total = ((Total + gst_total + add_surc_total)/100) * adv_tax;
                // let NetTotal = Total + gst_total + add_surc_total + adv_tax_total;
                setData(old =>
                    old.map((row, index) => {
                        const totalValue=Number(value)*Number(row.RATE)
                        const tgst=(totalValue/100)*Number(row.SALESTAXPER);
                        const tadsrc=(totalValue/100)*Number(row.ADDSURC);
                        let tadvtax = totalValue + tgst+tadsrc;
                        tadvtax=(tadvtax /100) * row.ADV_TAX_PER;
                        if (index === rowIndex) {
                            return {
                                ...old[rowIndex]!,
                                [columnId]: value,
                                VALUE:totalValue.toFixed(2),
                                ADV_TAX_AMOUNT:parseFloat(tadvtax.toFixed(2)),
                                ADDSURC_VALUE:tadsrc.toFixed(2),
                                GST_VALUE:tgst.toFixed(2),
                                TOT_VALUE:(tgst+tadsrc+tadvtax+totalValue).toFixed(2)
                            }
                        }
                        return row
                    })
                )
            },
        },
        debugTable: true,
    })
    return (
        <div>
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
                                    <TableHead  className={"px-4 py-4 font-medium text-black dark:text-white xl:pl-6"} key={header.id}>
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
                                <TableHead className={"px-4 py-4 font-medium text-black dark:text-white pl-4 xl:pl-6"} key={header.id}>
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
            {/*<div className={"mt-4"}>*/}
            {/*    <DataTablePagination table={table}/>*/}
            {/*</div>*/}
        </div>
    )
}
