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
import {Badge} from "@/components/ui/badge.tsx";
import {useState} from "react";

export const CATEGORY_COLS: ColumnDef<categoryType>[] = [
    {
        accessorKey: "CATEGORY",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Category Name" />
        ),
    },
    {
        accessorKey: "TYPE",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Category Type" />
        ),
        cell: ({row}) => {
            return(
                <Badge className={"text-white"}>{row.original.TYPE??"OTHER"}</Badge>
            )
        },
    },
    {
        accessorKey: "actions",
        header: "Subcategories",
        cell: ({row}) => {
            const [open,setOpen]=useState(false);
            return(
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger onClick={()=>setOpen(true)}  asChild>
                        <IoEyeOutline className={"text-zinc-900 dark:text-white cursor-pointer"} size={20}/>
                    </DialogTrigger>
                    <DialogContent className="text-zinc-900 dark:text-white sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Sub Category List</DialogTitle>
                            <DialogDescription>
                                {row.original?.SUBCATEGORIES&&row.original?.SUBCATEGORIES?.length>0&&<div className={"mt-2"}>
                                   {row.original.SUBCATEGORIES.map((el,index)=>{
                                       return(
                                           <li key={index}>{el}</li>
                                       )
                                   })}
                               </div>}
                                {row.original.SUBCATEGORIES?.length<=0&&<p>There is No Sub Category Against This Category</p>}
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button onClick={()=>setOpen(false)} className={"text-white"} type="button">Close</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )
        },
    },
]
