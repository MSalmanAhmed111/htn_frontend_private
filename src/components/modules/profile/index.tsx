import { Stepper} from 'react-form-stepper';
import GeneralInfoForm from "@/components/modules/profile/general-info.tsx";
import ProfileService from "@/services/profile.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import BankDetailsForm from "@/components/modules/profile/bank/bank-details.tsx";
import BusinessTurnoverForm from "@/components/modules/profile/turnover/business-turnover.tsx";
import StaffDetailsForm from "@/components/modules/profile/staff/staff-details.tsx";
import tokenService from "@/services/token.service.ts";
import {useProfileStore} from "@/store/profile.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command.tsx";
import {cn} from "@/lib/utils.ts";
import DistributorService from "@/services/distributor.service.tsx";
import {useState} from "react";
import {useUserStore} from "@/store/user.store.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import StructuringInfoForm from "@/components/modules/profile/structuring-info.tsx";

const steps = [
    { label: 'General Information' },
    { label: 'Staff Information'},
    { label: 'Hilton Structure Information'},
    { label: 'Business Information'},
    { label: 'Bank Details'},
];
const ProfileStepper=()=>{
    const [selectedDistributor,setSelectedDistributor]=useState("");
    const company=tokenService.getCompany();
    const [open,setOpen]=useState(false);
    const {userRole}=useUserStore();
    const user=tokenService.getUser();
    const {useFetchAllDistributors}=DistributorService();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:company?.COMP_CODE
    })
    const payload={
        COMP_CODE:"002",
        USER_ID:userRole===USER_ROLES.DISTRIBUTOR?user?.data.userID:selectedDistributor
    }
    const {step}=useProfileStore();
    const {useHandleApproveUserProfile,useFetchStructuringInfo,useFetchProfileData,useFetchGetBankDetails,useFetchBusinessTurnoverDetails,useFetchStaffInfo}=ProfileService();
    const {data:profileData,isLoading:isProfileDataLoading}=useFetchProfileData(
        payload
    );
    const {data:bankData,isLoading:isBankDataLoading}=useFetchGetBankDetails(
        payload
    );
    const {data:turnoverData,isLoading:isTurnoverDataLoading}=useFetchBusinessTurnoverDetails(
        payload
    );
    const {data:staffData,isLoading:isStaffDataLoading}=useFetchStaffInfo(
        payload
    );
    const {data:structuringData,isLoading:isStructuringDataLoading}=useFetchStructuringInfo(
        payload
    );
    const {mutate:approveProfile,isPending:isApproveProfilePending}=useHandleApproveUserProfile();
    function getSectionComponent() {

        switch(step) {
            case 0: return(
                <>
                    {isProfileDataLoading&&<LoadingPage/>}
                    {!isProfileDataLoading&&<GeneralInfoForm profile={profileData}/>}
                </>
            );
            case 1: return(
                <>
                    {isStaffDataLoading&&<LoadingPage/>}
                    {!isStaffDataLoading&&<StaffDetailsForm staff={staffData}/>}
                </>
            );
            case 2: return(
                <>
                    {isStructuringDataLoading&&<LoadingPage/>}
                    {!isStructuringDataLoading&&<StructuringInfoForm info={structuringData}/>}
                </>
            );

            case 3: return(
                <>
                    {isTurnoverDataLoading&&<LoadingPage/>}
                    {!isTurnoverDataLoading&&<BusinessTurnoverForm turnover={turnoverData}/>}
                </>
            );

            case 4: return(
                <>
                    {isBankDataLoading&&<LoadingPage/>}
                    {!isBankDataLoading&&<BankDetailsForm bank={bankData}/>}
                </>
            );

            default: return null;
        }
    }
    return (
        <div>
            <div className={"flex gap-4 justify-center items-center "}>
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
                                            key={el.CODE}
                                            value={el.USER_ID}
                                            onSelect={(currentValue) => {
                                                const dist=distributorData?.data.find((el)=>el.USER_ID===currentValue)?.USER_ID
                                                setSelectedDistributor(currentValue === selectedDistributor ? "" : dist||"")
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
                {userRole===USER_ROLES.ADMIN&&profileData&&<Button onClick={()=>approveProfile({id:profileData?.data[0].PROFILE_ID||"",status:"1"})} className={"text-white"}>
                    {isApproveProfilePending?<DefaultLoader/>:"Approve Profile"}
                </Button>}
            </div>
            <Stepper
                steps={steps}
                activeStep={step}/>
            <div style={{padding: '20px'}}>
                {getSectionComponent()}
            </div>
        </div>
    )
}
export default ProfileStepper;
