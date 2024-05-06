import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import ComplaintsService from "@/services/complaints.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import TokenService from "@/services/token.service.ts";
import {useState} from "react";
import {USER_ROLES} from "@/lib/enums";
import {ComplaintsDataTable} from "@/components/modules/complaints/complaints-data-table.tsx";
import {COMPLAINTS_COLS} from "@/components/modules/complaints/complaints-columns.tsx";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command.tsx";
import {cn} from "@/lib/utils.ts";
import DistributorService from "@/services/distributor.service.tsx";
import tokenService from "@/services/token.service.ts";
import {useUserStore} from "@/store/user.store.ts";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
const ViewComplaintsPage=()=>{
    const {useFetchAllComplaints}=ComplaintsService();
    const user=TokenService.getUser();
    const [open,setOpen]=useState(false);
    const [selectedDistributor,setSelectedDistributor]=useState(user?.data?.userType===USER_ROLES.ADMIN?"ALL":user?.data?.code);
    const {useFetchAllDistributors}=DistributorService();
    const [status,setStatus]=useState("");
    const {userRole}=useUserStore();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    })

    const comp_code=TokenService.getCompany()?.COMP_CODE;
    const {data:complaintData,isPending:isComplaintDataPending}=useFetchAllComplaints(selectedDistributor||"ALL",comp_code||"002",status);
    return(
        <DashboardLayout>
            {isComplaintDataPending&&<LoadingPage/>}
            {!isComplaintDataPending&&<div className={"flex items-center gap-4 mb-2"}>
                <Select value={status} onValueChange={(e)=>setStatus(e)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Query Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="PENDING">PENDING</SelectItem>
                        <SelectItem value="IN PROCESS">IN PROCESS</SelectItem>
                        <SelectItem value="REJECTED">REJECTED</SelectItem>
                        <SelectItem value="RESOLVED">RESOLVED</SelectItem>
                    </SelectContent>
                </Select>
                {userRole===USER_ROLES.ADMIN&&distributorData&&distributorData.data&&<Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className=" justify-between"
                        >
                            {selectedDistributor
                                ? distributorData?.data.find((el) => el.CODE === selectedDistributor)?.NAME
                                : "Select Distributor..."}
                            <ChevronsUp className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0">
                        <Command>
                            <CommandList>
                                <CommandInput placeholder="Search distributor..." />
                                <CommandEmpty>No Distributors found.</CommandEmpty>
                                <CommandGroup>
                                    {distributorData?.data.map((el) => (
                                        <CommandItem
                                            key={el.CODE}
                                            value={el.USER_ID}
                                            onSelect={(currentValue) => {
                                                const dist=distributorData?.data.find((el)=>el.USER_ID===currentValue)?.CODE
                                                setSelectedDistributor(currentValue === selectedDistributor ? "" : dist||"")
                                                setOpen(false)
                                            }}
                                        >
                                            <Check
                                                className={cn(
                                                    "mr-2 h-4 w-4",
                                                    selectedDistributor === el.CODE ? "opacity-100" : "opacity-0"
                                                )}
                                            />
                                            {el.NAME}
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </CommandList>

                        </Command>
                    </PopoverContent>
                </Popover>}
            </div>}

            {!isComplaintDataPending&&<ComplaintsDataTable columns={COMPLAINTS_COLS} data={complaintData?.data||[]}/>}
        </DashboardLayout>
    )
}
export default ViewComplaintsPage;