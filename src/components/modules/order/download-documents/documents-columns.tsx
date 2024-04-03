"use client"
import { IoEyeOutline } from "react-icons/io5";

import { ColumnDef } from "@tanstack/react-table"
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
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import {Button} from "@/components/ui/button.tsx";
import {documentType} from "@/lib/schema/documents.ts";
import DocumentService from "@/services/document.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {Badge} from "@/components/ui/badge.tsx";

export const DOCUMENT_COLS: ColumnDef<documentType>[] = [
    {
        accessorKey: "DOC_TYPE",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Doc Type" />
        ),
        cell: ({row}) => {
            const docType=row.original.DOC_TYPE;
            return (
                <>
                    {docType==="INVOICE"&&<Badge className={"bg-[#0369a1] hover:bg-[#0369a1]/80"}  variant={"success"}>{docType}</Badge>}
                    {docType==="LEDGER"&&<Badge className={"bg-[#9d174d] hover:bg-[#9d174d]/80"}  variant={"success"}>{docType}</Badge>}
                    {docType==="DISPATCH"&&<Badge className={"bg-[#3730a3] hover:bg-[#3730a3]/80"}  variant={"success"}>{docType}</Badge>}
                </>

            )
        }
    },
    {
        accessorKey: "YEAR",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Due Date" />
        ),
    },
    {
        accessorKey: "MON",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Month" />
        ),
    },
    {
        accessorKey: "DocName",
        header: "Doc Name",
        cell: ({row}) => {
            return(
                <p>{row.original.DOC_NUMBER}{row.original.FILE_TYPE}</p>
            )
        },
    },
    {
        accessorKey: "STATUS",
        header:"Status",
        cell: ({row}) => {
            const isConfirmed=row.original.IS_CONFIRMED;
            return (
                <>
                    {isConfirmed&&<Badge  variant={"success"}>CONFIRMED</Badge>}
                    {!isConfirmed&&<Badge variant={"destructive"} >UN CONFIRMED</Badge>}
                </>

            )
        }
    },
    {
        accessorKey: "actions",
        header: () => (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <p>Action</p>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>You Can Mark Your Document As Viewed And Confirm It</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        ),
        cell: ({row}) => {
           const isConfirmed=row.original.IS_CONFIRMED;
           const {userRole}=useUserStore();
           const {useHandleSaveDocStatus}=DocumentService();
           const {mutate:handleSaveDoc,isPending:isSaveDocPending}=useHandleSaveDocStatus();
            return(
                <Dialog>
                    {!isConfirmed&&userRole===USER_ROLES.DISTRIBUTOR&&<DialogTrigger  asChild>
                        <IoEyeOutline className={"text-zinc-900 cursor-pointer"} size={20}/>
                    </DialogTrigger>}
                    <DialogContent className="text-zinc-900 sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Mark As Viewed</DialogTitle>
                            <DialogDescription>
                                Are you sure you are confirming  this document?
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter className={"flex"}>
                            <Button onClick={()=>handleSaveDoc({id:row.original.ID})} className={"text-white"} type="button">{isSaveDocPending?<DefaultLoader/>:"Confirm"}</Button>
                            <Button className={"text-white"} type="button">Close</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )
        },
    },
]
