import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import ClaimsService from "@/services/claims.service.tsx";
import {useSearchParams} from "react-router-dom";

const ClaimDetailsPage=()=>{
    const [searchParams]=useSearchParams();
    const {useFetchClaimDetails}=ClaimsService();
    const {data:claimData,isLoading:isClaimDataLoading}=useFetchClaimDetails(searchParams.get("id")||"");
 return(
     <DashboardLayout>

     </DashboardLayout>
 )
}
export default ClaimDetailsPage;