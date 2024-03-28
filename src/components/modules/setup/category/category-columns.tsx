"use client"
import { IoEyeOutline } from "react-icons/io5";

import { ColumnDef } from "@tanstack/react-table"
import {categoryType} from "@/lib/schema/category.ts";
import {DataTableColumnHeader} from "@/components/common/data-table/data-table-header.tsx";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog.tsx"
import {Button} from "@/components/ui/button.tsx";

export const CATEGORY_COLS: ColumnDef<categoryType>[] = [
    {
        accessorKey: "CATEGORY_ID",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Category ID" />
        ),
    },
    {
        accessorKey: "CATEGORY",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Category Name" />
        ),
    },
    {
        accessorKey: "actions",
        header: "Actions",
        cell: () => {
            return(
                <Dialog>
                    <DialogTrigger  asChild>
                        <IoEyeOutline className={"text-zinc-900 dark:text-white cursor-pointer"} size={20}/>
                    </DialogTrigger>
                    <DialogContent className="text-zinc-900 dark:text-white sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Sub Category List</DialogTitle>
                            <DialogDescription>
                                There is No Sub Category Against This Category
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button className={"text-white"} type="button">Close</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )
        },
    },
]
