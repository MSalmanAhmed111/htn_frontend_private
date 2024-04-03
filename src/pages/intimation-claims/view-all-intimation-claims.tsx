import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";

const ViewAllIntimationClaims=()=>{
    const navigate=useNavigate()
    return(
        <DashboardLayout>
            <Button onClick={()=>navigate(ROUTE_PATHS.ADD_INTIMATION_CLAIMS)} className={"bg-primary text-white"}>Add A Claim</Button>
        </DashboardLayout>
    )
}
export default ViewAllIntimationClaims;