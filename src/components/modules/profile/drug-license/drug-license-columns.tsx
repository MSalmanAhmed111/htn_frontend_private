"use client"

import { ColumnDef } from "@tanstack/react-table"
import {DataTableColumnHeader} from "@/components/common/data-table/data-table-header.tsx";
import {licenseType} from "@/lib/schema/profile.ts";
import {
    Dialog,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useUserStore} from "@/store/user.store.ts";
import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {USER_ROLES} from "@/lib/enums";
import {Badge} from "@/components/ui/badge.tsx";
import {CheckIcon} from "lucide-react";
import {CircleXIcon} from "lucide-react";
import { IoEyeOutline } from "react-icons/io5";
import {useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";

export const DRUG_COLS: ColumnDef<licenseType>[] = [
    {
        accessorKey: "FORM_NO",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Form No #" />
        ),
    },
    {
        accessorKey: "NATURE_OF_LICENSE",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Nature Of License" />
        ),
    },
    {
        accessorKey: "DRUG_LICENSE_NO",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Drug License No" />
        ),
    },
    {
        accessorKey: "FROMS",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Validity From" />
        ),
        cell: ({row}) => {
            return (
               <p>{row.original.FROMS?.split("T")[0]}</p>
            )
        }
    },
    {
        accessorKey: "TOS",
        enableColumnFilter:true,
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Validity To" />
        ),
        cell: ({row}) => {
            return (
                <p>{row.original.TOS?.split("T")[0]}</p>
            )
        }
    },
    {
        accessorKey: "STATUS",
        header:"Status",
        cell: ({row}) => {
            return (
                <>
                    {row.original.STATUS?<>
                        {row.original.STATUS==="APPROVED"&&<Badge variant={"success"}>{row.original.STATUS}</Badge>}
                        {row.original.STATUS==="REJECTED"&&<Badge variant={"destructive"}>{row.original.STATUS}</Badge>}
                    </>:<p>-</p>}
              </>

            )
        }
    },
    {
        accessorKey: "actions",
        header: "Actions",
        cell: ({row}) => {
            const navigate=useNavigate();
            const {userRole}=useUserStore();
            const {useHandleApproveDrugLicense}=ProfileService();
            const {mutate,isPending}=useHandleApproveDrugLicense();
            return (
                <div className={"flex gap-2"}>
                    {userRole===USER_ROLES.ADMIN&&<div className={"flex gap-4"}>
                        <Dialog>
                            <DialogTrigger asChild>
                                <CheckIcon className={"text-zinc-900 dark:text-white cursor-pointer"} size={20}/>
                            </DialogTrigger>
                            <DialogContent className="text-zinc-900 dark:text-white sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>Approve</DialogTitle>
                                    <DialogDescription>
                                        Are You Sure You Want To Approve Drug License
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button onClick={() => mutate({
                                        id: row.original.ID,
                                        user_type: "A",
                                        status: "APPROVED"
                                    })} className={"text-white"} type="button">{isPending ?
                                        <DefaultLoader/> : "Confirm"}</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        <Dialog>
                            <DialogTrigger asChild>
                                <CircleXIcon className={"text-zinc-900 dark:text-white cursor-pointer"} size={20}/>
                            </DialogTrigger>
                            <DialogContent className="text-zinc-900 dark:text-white sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>Reject</DialogTitle>
                                    <DialogDescription>
                                        Are You Sure You Want To Reject Drug License
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button onClick={() => mutate({
                                        id: row.original.ID,
                                        user_type: "A",
                                        status: "REJECTED"
                                    })} className={"text-white"} type="button">{isPending ?
                                        <DefaultLoader/> : "Confirm"}</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>}
                    <IoEyeOutline size={20} onClick={()=>{navigate(ROUTE_PATHS.ADD_DRUG_LICENSE+`?ID=${row.original.ID}`)}} className={"cursor-pointer"}/>
                </div>

            )
        }
    }
]
