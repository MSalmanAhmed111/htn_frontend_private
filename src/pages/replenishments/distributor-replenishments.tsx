import ReplenishmentService from "@/services/replenishment.service.tsx";
import {useMemo, useState} from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {ReplenishmentsDataTable} from "@/components/modules/replenishments/replenishments-data-table.tsx";
import {REPLENISHMENTS_DIST_COLS} from "@/components/modules/replenishments/replenishment-dist-cols.tsx";
import {USER_ROLES} from "@/lib/enums";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command.tsx";
import {cn} from "@/lib/utils.ts";
import DistributorService from "@/services/distributor.service.tsx";
import tokenService from "@/services/token.service.ts";
import {useUserStore} from "@/store/user.store.ts";

const DistributorReplenishments=()=>{
    const [month,setMonth]=useState("04");
    const [open,setOpen]=useState(false);
    const [selectedDistributor,setSelectedDistributor]=useState("");
    const [year,setYear]=useState("23");
    const {useFetchDistributorReplenishments}=ReplenishmentService();
    const {useFetchAllDistributors}=DistributorService();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    })
    const distCode=useMemo(()=>{
        return distributorData?.data?.find((el)=>el?.USER_ID===selectedDistributor)?.CODE;
    },[selectedDistributor])
    const {userRole}=useUserStore();
    const {data:replenishmentData,isLoading:isReplenishmentDataLoading}=useFetchDistributorReplenishments(year,month,distCode)
    if(isReplenishmentDataLoading){
        return  <DashboardLayout>
            <LoadingPage/>
        </DashboardLayout>
    }
    return(
        <DashboardLayout>
            <div className={"flex justify-between items-center mb-2 w-full"}>
                <h2 className={"font-bold text-zinc-900 dark:text-white text-2xl"}>Distributor Replenishments</h2>
            </div>
            {userRole===USER_ROLES.ADMIN&&distributorData&&distributorData.data&&<Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className=" justify-between"
                    >
                        {selectedDistributor
                            ? distributorData?.data.find((el) => el.USER_ID === selectedDistributor)?.NAME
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
                                        key={el.USER_ID}
                                        value={el.USER_ID}
                                        onSelect={(currentValue) => {
                                            setSelectedDistributor(currentValue === selectedDistributor ? "" : currentValue)
                                            setOpen(false)
                                        }}
                                    >
                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                selectedDistributor === el.USER_ID ? "opacity-100" : "opacity-0"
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
            <ReplenishmentsDataTable month={month} year={year} setMonth={setMonth} setYear={setYear} columns={REPLENISHMENTS_DIST_COLS} data={replenishmentData?.data||[]}/>
        </DashboardLayout>
    )
}
export default DistributorReplenishments;