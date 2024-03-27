import { Stepper} from 'react-form-stepper';
import {useState} from "react";
import GeneralInfoForm from "@/components/modules/profile/general-info.tsx";
import ProfileService from "@/services/profile.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import BankDetailsForm from "@/components/modules/profile/bank/bank-details.tsx";
import IdentityDetails from "@/components/modules/profile/identity/identity-details.tsx";
import BusinessTurnoverForm from "@/components/modules/profile/business-turnover.tsx";
import StaffDetailsForm from "@/components/modules/profile/staff-details.tsx";
import tokenService from "@/services/token.service.ts";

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
        userID:user?.data.userID
    }

    const [ activeStep, setActiveStep ] = useState(0);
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

        switch(activeStep) {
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
                    {!isTurnoverDataLoading&&<BusinessTurnoverForm turnoverData={turnoverData}/>}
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
                activeStep={activeStep}/>
            <div style={{padding: '20px'}}>
                {getSectionComponent()}
                {(activeStep !== 0 && activeStep !== steps.length - 1)
                    && <button onClick={() => setActiveStep(activeStep - 1)}>Previous</button>
                }
                {activeStep !== steps.length - 1
                    && <button onClick={() => setActiveStep(activeStep + 1)}>Next</button>
                }
            </div>
        </div>
    )
}
export default ProfileStepper;
