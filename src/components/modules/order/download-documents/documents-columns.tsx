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
import {extractDateFromDoc, removeDuplicateFileExtensions, truncateString} from "@/lib/helpers";
import Moment from "react-moment";
import { MEDIA_BASEURL } from "@/lib/constants";
import { useState } from "react";
import { DialogClose } from "@radix-ui/react-dialog";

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
                    {docType==="INVOICE"&&<Badge className={"bg-[#0369a1] hover:bg-[#0369a1]/80"}  variant={"success"}><a href={row.original.FILE_URL} download>{docType}</a></Badge>}
                    {docType==="LEDGER"&& <Badge className={"bg-[#9d174d] hover:bg-[#9d174d]/80"} variant={"success"}><a
                        href={`${MEDIA_BASEURL}/${row.original.FILE_NAME.replace("#","%23")}`} target="_blank">{docType}</a></Badge>}
                    {docType === "DISPATCH" &&
                        <Badge className={"bg-[#3730a3] hover:bg-[#3730a3]/80"} variant={"success"}><a
                        href={`${MEDIA_BASEURL}/${row.original.FILE_NAME.replace("#","%23")}`} target="_blank">{docType}</a></Badge>}

                        {docType !== "DISPATCH" &&docType !== "INVOICE" &&docType !== "LEDGER" &&
                        <Badge className={"bg-[#3730a3] hover:bg-[#3730a3]/80"} variant={"success"}><a
                            href={`${MEDIA_BASEURL}/${row.original.FILE_NAME}`} target="_blank">{docType}</a></Badge>}
                </>

            )
        }
    },
    {
        accessorKey: "DOC_NUMBER",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="DC Number" />
        ),
    },
    {
        accessorKey: "INVOICE_NO",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Invoice Number" />
        ),
        cell: ({row}) => {
            const numberPattern = /(?:^|[^0-9])([0-9]{10})(?:[^0-9]|$)/;
            const match = row.original.FILE_NAME.match(numberPattern);
            const number = match ? match[1] : null;
            return(
                <p>{number??"-"}</p>
            )
        },
    },
    {
        accessorKey: "INVOICE_DATE",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Invoice Date" />
        ),
        cell: ({row}) => {
            return(
               <Moment format={"DD/MM/YYYY"} date={row.original.UPLOAD_DATE}></Moment>
            )
        },
    },
    {
        accessorKey: "FROM",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="From" />
        ),
        cell: ({row}) => {
            return(
                <>
                    {extractDateFromDoc(row.original.FILE_NAME).from}
                </>
            )
        },
    },
    {
        accessorKey: "TO",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="To" />
        ),
        cell: ({row}) => {
            return(
                <>
                    {extractDateFromDoc(row.original.FILE_NAME).to}
                </>
            )
        },
    },
    {
        accessorKey: "FILE_NAME",
        header: "Doc Name",
        cell: ({row}) => {
            return(
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <p>{truncateString(removeDuplicateFileExtensions(row.original.FILE_NAME||""),20)}</p>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{removeDuplicateFileExtensions(row.original.FILE_NAME)}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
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
                    {!isConfirmed&&userRole===USER_ROLES.DISTRIBUTOR&&row.original.DOC_TYPE!=="DISPATCH"&&<DialogTrigger  asChild>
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
                            <DialogClose>
                            <Button className={"text-white"} type="button">Close</Button>
                            </DialogClose>
                        
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )
        },
    },
]
