import { Stepper} from 'react-form-stepper';
import GeneralInfoForm from "@/components/modules/profile/general-info.tsx";
import ProfileService from "@/services/profile.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import BankDetailsForm from "@/components/modules/profile/bank/bank-details.tsx";
import IdentityDetails from "@/components/modules/profile/identity/identity-details.tsx";
import BusinessTurnoverForm from "@/components/modules/profile/turnover/business-turnover.tsx";
import StaffDetailsForm from "@/components/modules/profile/staff/staff-details.tsx";
import tokenService from "@/services/token.service.ts";
import {useProfileStore} from "@/store/profile.store.ts";

const steps = [
    { label: 'General Information' },
    { label: 'Bank Details'},
    { label: 'Identity Details'},
    { label: 'Business Turnover'},
    { label: 'Staff Info'},
];
const ProfileStepper=()=>{
    const company=tokenService.getCompany();
    const user=tokenService.getUser();
    const payload={
        COMP_CODE:company?.COMP_CODE,
        USER_ID:user?.data.userID
    }
    const {step}=useProfileStore();
    const {useFetchProfileData,useFetchGetBankDetails,useFetchIdentityDetails,useFetchBusinessTurnoverDetails,useFetchStaffInfo}=ProfileService();
    const {data:profileData,isLoading:isProfileDataLoading}=useFetchProfileData(
        payload
    );
    const {data:bankData,isLoading:isBankDataLoading}=useFetchGetBankDetails(
        payload
    );
    const {data:identityData,isLoading:isIdentityDataLoading}=useFetchIdentityDetails(
        payload
    );
    const {data:turnoverData,isLoading:isTurnoverDataLoading}=useFetchBusinessTurnoverDetails(
        payload
    );
    const {data:staffData,isLoading:isStaffDataLoading}=useFetchStaffInfo(
        payload
    );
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
                    {isBankDataLoading&&<LoadingPage/>}
                    {!isBankDataLoading&&<BankDetailsForm bank={bankData}/>}
                </>
            );
            case 2: return(
                <>
                    {isIdentityDataLoading&&<LoadingPage/>}
                    {!isIdentityDataLoading&&<IdentityDetails identity={identityData}/>}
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
                    {isStaffDataLoading&&<LoadingPage/>}
                    {!isStaffDataLoading&&<StaffDetailsForm staff={staffData}/>}
                </>
            );
            default: return null;
        }
    }
    return (
        <div>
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
