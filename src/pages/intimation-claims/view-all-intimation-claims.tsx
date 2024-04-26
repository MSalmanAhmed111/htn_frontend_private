import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import ClaimsService from "@/services/claims.service.tsx";
import {useState} from "react";
import {DatePicker} from "@/components/ui/date-picker.tsx";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {ClaimsDataTable} from "@/components/modules/claims/claims-data-table.tsx";
import {CLAIMS_COLS} from "@/components/modules/claims/claims-columns.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
const ViewAllIntimationClaims=()=>{
    const navigate=useNavigate()
    const {useFetchClaimsSearch}=ClaimsService();
    const [startDate,setStartDate]=useState<Date>();
    const [endDate,setEndDate]=useState<Date|undefined>(new Date());
    const [orderStatus,setOrderStatus]=useState("Y");
    const {data:claimData,isPending:isClaimDataPending}=useFetchClaimsSearch(orderStatus,"1",startDate?.toISOString().split("T")[0]||"",endDate?.toISOString()?.split("T")[0]||"");
    if(isClaimDataPending){
        return <DashboardLayout>
            <LoadingPage/>
        </DashboardLayout>
    }

    return(
        <DashboardLayout>
            <Button onClick={()=>navigate(ROUTE_PATHS.ADD_CLAIMS)} className={"bg-primary text-white"}>Add A Claim</Button>
            <div className={"flex flex-wrap gap-2 items-center mt-2 mb-4"}>
                <DatePicker placeholder={"Orders From"} date={startDate} setDate={setStartDate}/>
                <DatePicker placeholder={"Orders To"} date={endDate} setDate={setEndDate}/>
                <Select value={orderStatus} onValueChange={(e)=>setOrderStatus(e)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Order Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Status</SelectLabel>
                            <SelectItem value="Y">Confirmed</SelectItem>
                            <SelectItem value="N">Un Confirmed</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
            <ClaimsDataTable columns={CLAIMS_COLS} data={claimData?.data||[]}/>
        </DashboardLayout>
    )
}
export default ViewAllIntimationClaims;