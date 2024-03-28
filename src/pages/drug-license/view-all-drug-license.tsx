import ProfileService from "@/services/profile.service.tsx";
import tokenService from "@/services/token.service.ts";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {DrugLicenseDataTable} from "@/components/modules/profile/drug-license/drug-license-data-table.tsx";
import {DRUG_COLS} from "@/components/modules/profile/drug-license/drug-license-columns.tsx";
import DistributorService from "@/services/distributor.service.tsx";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList
} from "@/components/ui/command"
import {useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {cn} from "@/lib/utils.ts";

const ViewAllDrugLicense=()=>{
    const [open,setOpen]=useState(false);
    const [selectedDistributor,setSelectedDistributor]=useState("");
    const company=tokenService.getCompany();
    const {userRole}=useUserStore();
    const user=tokenService.getUser();
    const payload={
        COMP_CODE:company?.COMP_CODE,
        USER_ID:userRole===USER_ROLES.DISTRIBUTOR?user?.data.userID:selectedDistributor,
    }
    const {useFetchDrugLicense}=ProfileService();
    const {data:licenseData,isLoading:isLicenseDataLoading}=useFetchDrugLicense(payload);
    const {useFetchAllDistributors}=DistributorService();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    })
    console.log(user?.data.code)
    return(
        <DashboardLayout>
            {isLicenseDataLoading?<LoadingPage/>:<>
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
                <DrugLicenseDataTable columns={DRUG_COLS} data={licenseData?.data||[]}/>
            </>}
        </DashboardLayout>
    )
}
export default ViewAllDrugLicense;