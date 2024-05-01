"use client"
import { ColumnDef } from "@tanstack/react-table"
import {queryItemType} from "@/lib/schema/complaints.ts";
import { Textarea } from "@/components/ui/textarea"
import { VscCommentUnresolved } from "react-icons/vsc";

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
    Dialog, DialogClose,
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
import Moment from "react-moment";
export const COMPLAINTS_COLS: ColumnDef<queryItemType>[] = [
    {
        accessorKey: "SUBJECT",
        header:"Subject",
        cell: ({row}) => {
            return (
                <p>{truncateString(row.original.SUBJECT, 20)}</p>
            )
        },
    },
    {
        accessorKey: "COMMENTS",
        header:"Comments",
        cell: ({row}) => {
            return(
                <p>{truncateString(row.original.COMMENTS,20)}</p>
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
        accessorKey: "CREATED_DATE",
        header:"Created On",
        cell: ({row}) => {
            return(
               <Moment date={row.original.CREATED_DATE} format={"MM/DD/YYYY"}></Moment>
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
                        <DialogTrigger  asChild>
                            <IoEyeOutline className={"text-zinc-900 cursor-pointer"} size={20}/>
                        </DialogTrigger>
                        <DialogContent className="text-zinc-900 sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>{row.original.SUBJECT}</DialogTitle>
                            </DialogHeader>
                            <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Complaint Message:</h2>
                                <p className={"text-black"}>{row.original.COMMENTS}</p>
                            </div>
                            <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Complaint Type:</h2>
                                <p className={"text-black"}>{row.original.TYPE}</p>
                            </div>
                            <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Category:</h2>
                                <p className={"text-black"}>{row.original.CATEGORY}</p>
                            </div>
                            <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Sub Categories:</h2>
                                {row.original.SUBCATEGORIES&&Array.isArray(row.original.SUBCATEGORIES)&&row.original.SUBCATEGORIES.length>0&&<div>
                                    {row.original.SUBCATEGORIES.map((el,index)=>{
                                        return(
                                            <Badge className={"text-white"} key={index}>{el}</Badge>
                                        )
                                    })}
                                </div>}
                            </div>
                            <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Created By:</h2>
                                <p className={"text-black"}>{row.original.CREATED_BY}</p>
                            </div>
                            <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Created Date:</h2>
                                <Moment date={row.original.CREATED_DATE} format={"MM/DD/YYYY"}></Moment>
                            </div>
                            <DialogFooter className={"flex"}>
                                <DialogClose asChild={true}>
                                    <Button className={"text-white"} type="button">Close</Button>
                                </DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                    <Dialog>
                        {userRole === USER_ROLES.ADMIN && <DialogTrigger asChild>
                            <VscCommentUnresolved className={"text-zinc-900 cursor-pointer"} size={20}/>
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
                                <DialogClose asChild={true}>
                                    <Button className={"text-white"} type="button">Close</Button>
                                </DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

            )
        },
    },
]
