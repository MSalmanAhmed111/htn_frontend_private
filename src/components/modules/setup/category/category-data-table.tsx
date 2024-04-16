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
import {useFieldArray, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import CategoryService from "@/services/category.service.tsx";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import { ScrollArea } from "@/components/ui/scroll-area"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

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
    })
    const { fields, append } = useFieldArray({
        control:form.control, // control props comes from useForm (optional: if you are using FormProvider)
        name: "SUBCATEGORIES", // unique name for your Field Array
    });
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
                <DialogContent className="!text-zinc-900 dark:!text-white sm:max-w-[425px] z-999999">
                    <DialogHeader>
                        <DialogTitle>Add A New Category</DialogTitle>
                        <DialogDescription>
                            Create A New Category
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="">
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
                            <FormField
                                control={form.control}
                                name="TYPE"
                                render={({ field }) => (
                                    <FormItem className="space-y-3 mt-4">
                                        <FormLabel>Category Type</FormLabel>
                                        <FormControl>
                                            <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="flex flex-col space-y-1"
                                            >
                                                <FormItem className="flex items-center space-x-3 space-y-0">
                                                    <FormControl>
                                                        <RadioGroupItem value="WAREHOUSE" />
                                                    </FormControl>
                                                    <FormLabel className="font-normal">
                                                        Warehouse
                                                    </FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-3 space-y-0">
                                                    <FormControl>
                                                        <RadioGroupItem value="DISTRIBUTION" />
                                                    </FormControl>
                                                    <FormLabel className="font-normal">
                                                        Distributor
                                                    </FormLabel>
                                                </FormItem>
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className={"w-full flex mt-4 items-center justify-between"}>
                                <h2 className={"font-semibold"}>Sub Categories</h2>
                                <Button onClick={()=>append("")} className={"text-white"} type={"button"}>Add</Button>
                            </div>
                            <ScrollArea className="max-h-[150px] gap-4 flex flex-col">
                                {fields.map((_,index)=>{
                                    return(
                                        <FormField
                                            control={form.control}
                                            name={`SUBCATEGORIES.${index}`}
                                            render={({ field }) => (
                                                <FormItem className={"mt-2"}>
                                                    <FormControl>
                                                        <Input placeholder="SubCategory" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    )
                                })}
                            </ScrollArea>
                            <Button className={"text-white mt-4"} type="submit">{isHandleSaveCategoryPending?<DefaultLoader/>:"Create"}</Button>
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
