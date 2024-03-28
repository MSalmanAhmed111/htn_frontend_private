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
import {useState} from "react";
import {DataTablePagination} from "@/components/common/data-table/data-table-pagination.tsx";
import {DataTableViewOptions} from "@/components/common/data-table/data-table-column-toggle.tsx";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog.tsx";
import {Button} from "@/components/ui/button.tsx";
import {categorySchema} from "@/lib/schema/category.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import CategoryService from "@/services/category.service.tsx";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
}



export function CategoryDataTable<TData, TValue>({
                                             columns,
                                             data,
                                         }: DataTableProps<TData, TValue>) {
    // const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    //     []
    // )
    const [globalFilter,setGlobalFilter]=useState("")
    const [sorting, setSorting] = useState<SortingState>([])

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
        }
    })
    const {useHandleSaveCategory}=CategoryService()
    const {mutate:handleSaveCategory,isPending:isHandleSaveCategoryPending}=useHandleSaveCategory();
    const form = useForm<z.infer<typeof categorySchema>>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            CAT_ID: "temp",
        },
    })
    function onSubmit(values: z.infer<typeof categorySchema>) {
        handleSaveCategory(values);
    }
    return (
        <div>
        <div className="flex items-center justify-between py-4">
            <Input
                placeholder="Search..."
                value={globalFilter}
                onChange={(event) =>
                    setGlobalFilter(event.target.value)
                }
                className="max-w-sm"
            />
            <Dialog>
                <DialogTrigger asChild>
                    <Button className={"bg-zinc-900 dark:bg-red-700 dark:text-white hover:bg-zinc-700 hover:text-white text-white"} variant="outline">Add A Category</Button>
                </DialogTrigger>
                <DialogContent className="!text-zinc-900 dark:!text-white sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add A New Category</DialogTitle>
                        <DialogDescription>
                            Create A New Category
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="CAT"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Category Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Category Name" {...field} />
                                        </FormControl>
                                        <FormControl>
                                            This is the category name
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button className={"text-white"} type="submit">{isHandleSaveCategoryPending?<DefaultLoader/>:"Create"}</Button>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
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
        </div>
    )
}
