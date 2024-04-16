"use client"
import { ColumnDef } from "@tanstack/react-table"
import {queryItemType} from "@/lib/schema/complaints.ts";
import { Textarea } from "@/components/ui/textarea"

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import {truncateString} from "@/lib/helpers";
import {Badge} from "@/components/ui/badge.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {
    Dialog,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog.tsx";
import {USER_ROLES} from "@/lib/enums";
import {IoEyeOutline} from "react-icons/io5";
import {Button} from "@/components/ui/button.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import ComplaintService from "@/services/complaints.service.tsx";
import {useState} from "react";
export const COMPLAINTS_COLS: ColumnDef<queryItemType>[] = [
    {
        accessorKey: "SUBJECT",
        header:"Subject",
        cell: ({row}) => {
            return(
                <>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>{truncateString(row.original.SUBJECT,20)}</TooltipTrigger>
                            <TooltipContent>
                                <p>{row.original.SUBJECT}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </>
            )
        },
    },
    {
        accessorKey: "COMMENTS",
        header:"Comments",
        cell: ({row}) => {
            return(
                <>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>{truncateString(row.original.COMMENTS,20)}</TooltipTrigger>
                            <TooltipContent>
                                <p>{row.original.COMMENTS}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </>
            )
        },
    },
    {
        accessorKey: "STATUS",
        header:"Query Status",
        cell: ({row}) => {
            return(
                <>
                    {row.original.STATUS==="RESOLVED"&&<Badge variant={"success"}>{row.original.STATUS}</Badge>}
                    {row.original.STATUS==="REJECTED"&&<Badge variant={"destructive"}>{row.original.STATUS}</Badge>}
                    {row.original.STATUS==="PENDING"&&<Badge variant={"warning"}>{row.original.STATUS}</Badge>}
                </>
            )
        },
    },
    {
        accessorKey: "CATEGORY",
        header:"Category",
    },
    {
        accessorKey: "SUBCATEGORY_NAME",
        header:"SubCategory",
        cell: ({row}) => {
            return(
                <>
                    {row.original.SUBCATEGORY_NAME||"-"}
                </>
            )
        },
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
            const {useHandleUpdateComplaintStatus}=ComplaintService()
            const {userRole}=useUserStore()
            const [comments,setComments]=useState("");
            const {mutate:updateStatus,isPending:isUpdateStatusPending}=useHandleUpdateComplaintStatus();
            return(
                <div className={"flex gap-4"}>
                    <Dialog>
                        {userRole===USER_ROLES.ADMIN&&<DialogTrigger  asChild>
                            <IoEyeOutline className={"text-zinc-900 cursor-pointer"} size={20}/>
                        </DialogTrigger>}
                        <DialogContent className="text-zinc-900 sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Resolve Query</DialogTitle>
                                <DialogDescription>
                                    This Complaint Will Be Marked As Resolved
                                    <Textarea className={"mt-4"} value={comments} onChange={(e)=>setComments(e.target.value)}></Textarea>
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter className={"flex"}>
                                <Button onClick={()=>updateStatus({qry_id:row.original.QRY_ID||"",status:"RESOLVED",comment:comments})} className={"text-white"} type="button">{isUpdateStatusPending?<DefaultLoader/>:"Confirm"}</Button>
                                <Button className={"text-white"} type="button">Close</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

            )
        },
    },
]
