"use client"
import "react-vertical-timeline-component/style.min.css";
import { ScrollArea } from "@/components/ui/scroll-area"

import { ColumnDef } from "@tanstack/react-table"
import {queryItemType} from "@/lib/schema/complaints.ts";
import { Textarea } from "@/components/ui/textarea"
import { VscCommentUnresolved } from "react-icons/vsc";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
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
import { MEDIA_BASEURL } from "@/lib/constants";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import { RxActivityLog } from "react-icons/rx";
import moment from "moment";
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
                    {row.original.STATUS==="PENDING"&&<Badge className="bg-[#64748b] hover:bg-[#64748b]" variant={"warning"}>{row.original.STATUS}</Badge>}
                    {row.original.STATUS==="IN PROCESS"&&<Badge variant={"warning"}>{row.original.STATUS}</Badge>}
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
        accessorKey: "DIFFERENCE",
        header:"Respond Status",
        cell: ({row}) => {
           const today = moment(new Date());
           const closingDate= moment(new Date(row.original.CREATED_DATE));
           const diffInDays= today.diff(closingDate, 'days')   // =1
            return(
                <>
                {diffInDays<=7&&<p className="text-green-600">{diffInDays} Days</p>}
                {diffInDays>7&&<p className="text-red-600">{diffInDays} Days</p>}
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
            const [comments,setComments]=useState(row?.original?.ADMIN_REPLY??"");
            const [status,setStatus]=useState(row.original.STATUS??"")
            const {mutate:updateStatus,isPending:isUpdateStatusPending}=useHandleUpdateComplaintStatus();
            return(
                <div className={"flex gap-4"}>
                    <Dialog>
                        <DialogTrigger  asChild>
                            <IoEyeOutline className={"text-zinc-900 cursor-pointer"} size={20}/>
                        </DialogTrigger>
                        <DialogContent className="text-zinc-900 sm:max-w-[500px] z-[100000000]">
                            <DialogHeader>
                                <DialogTitle>{row.original.SUBJECT}</DialogTitle>
                            </DialogHeader>
                            {row.original.IMAGE&&<div>
                                <img width={200} height={200} src={`${MEDIA_BASEURL}/${row.original.IMAGE}`}></img>
                            </div>}
                            <div className="w-full grid grid-cols-1 md:grid-cols-2">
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
                            </div>
                           
                           

                
                           
                          <ScrollArea className="h-[150px] w-full">
                          <VerticalTimeline layout="1-column-left" className=" w-full"  lineColor="#e4e4e7">
                            
                            <VerticalTimelineElement
                                contentStyle={{
                                    background: "#b91c1c",
                                    color: "#fff",
                                }}
                                contentArrowStyle={{
                                    borderRight: "7px solid  rgb(33, 150, 243)",
                                }}
                                date={`${row.original.CREATED_DATE.split("T")[0]}`}
                                dateClassName="!text-white"
                                iconStyle={{ background: "#b91c1c", color: "#fff" }}
                                icon={<RxActivityLog />}
                            >
                                <h3 className="vertical-timeline-element-title">
                                    Complaint Created
                                </h3>
                            </VerticalTimelineElement>
                            {row.original.IN_PROC_DATE&&<VerticalTimelineElement
                                className="vertical-timeline-element--work"
                                contentStyle={{
                                    background: "#b91c1c",
                                    color: "#fff",
                                }}
                                contentArrowStyle={{
                                    borderRight: "7px solid  rgb(33, 150, 243)",
                                }}
                                date={`${row?.original?.IN_PROC_DATE?.split("T")[0]}`}
                                iconStyle={{ background: "#b91c1c", color: "#fff" }}
                                icon={<RxActivityLog />}
                            >
                                <h3 className="vertical-timeline-element-title">
                                    Complaint In Process
                                </h3>   
                            </VerticalTimelineElement>}
                            {row.original.CLOSE_DATE&&<VerticalTimelineElement
                                className="vertical-timeline-element--work"
                                contentStyle={{
                                    background: "#b91c1c",
                                    color: "#fff",
                                }}
                                contentArrowStyle={{
                                    borderRight: "7px solid  rgb(33, 150, 243)",
                                }}
                                date={`${row?.original?.CLOSE_DATE?.split("T")[0]}`}
                                iconStyle={{ background: "#b91c1c", color: "#fff" }}
                                icon={<RxActivityLog />}
                            >
                                <h3 className="vertical-timeline-element-title">
                                    Complaint Resolved
                                </h3>   
                            </VerticalTimelineElement>}
                            {row.original.REJ_DATE&&<VerticalTimelineElement
                                className="vertical-timeline-element--work"
                                contentStyle={{
                                    background: "#b91c1c",
                                    color: "#fff",
                                }}
                                contentArrowStyle={{
                                    borderRight: "7px solid  rgb(33, 150, 243)",
                                }}
                                date={`${row?.original?.REJ_DATE?.split("T")[0]}`}
                                iconStyle={{ background: "#b91c1c", color: "#fff" }}
                                icon={<RxActivityLog />}
                            >
                                <h3 className="vertical-timeline-element-title">
                                    Complaint Rejected
                                </h3>   
                            </VerticalTimelineElement>}
                    </VerticalTimeline>
                          </ScrollArea>

                          <div className={"flex flex-col"}>
                                <h2 className={"font-semibold text-primary"}>Complaint Response:</h2>
                                <p className={"text-black"}>{row?.original?.ADMIN_REPLY??"-"}</p>
                            </div>


                            <DialogFooter className={"flex"}>
                                <DialogClose asChild={true}>
                                    <Button className={"text-white"} type="button">Close</Button>
                                </DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                    <Dialog>
                        {userRole === USER_ROLES.ADMIN && row.original.STATUS!=="REJECTED"&& row.original.STATUS!=="RESOLVED"&& <DialogTrigger asChild>
                            <VscCommentUnresolved className={"text-zinc-900 cursor-pointer"} size={20}/>
                        </DialogTrigger>}
                        <DialogContent className="text-zinc-900 sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Resolve Query</DialogTitle>
                                <DialogDescription>
                                    This Complaint Will Be Marked As Resolved
                                    <Select onValueChange={(e)=>setStatus(e)} >
                                    <SelectTrigger className="mt-4">
                                    <SelectValue placeholder="Select Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                    <SelectItem value="IN PROCESS">In Process</SelectItem>
                                    <SelectItem value="REJECTED">Rejected</SelectItem>
                                    <SelectItem value="RESOLVED">Resolved</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                                </Select>
                                    <Textarea className={"mt-4"} value={comments} onChange={(e)=>setComments(e.target.value)}></Textarea>
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter className={"flex"}>
                                <Button onClick={()=>updateStatus({qry_id:row.original.QRY_ID||"",status:status,comment:comments})} className={"text-white"} type="button">{isUpdateStatusPending?<DefaultLoader/>:"Confirm"}</Button>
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
