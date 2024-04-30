import ReplenishmentService from "@/services/replenishment.service.tsx";
import {useState} from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {ReplenishmentsDataTable} from "@/components/modules/replenishments/replenishments-data-table.tsx";
import {REPLENISHMENTS_DIST_COLS} from "@/components/modules/replenishments/replenishment-dist-cols.tsx";

const DistributorReplenishments=()=>{
    const [month,setMonth]=useState("04");
    const [year,setYear]=useState("23");
    const {useFetchDistributorReplenishments}=ReplenishmentService();
    const {data:replenishmentData,isLoading:isReplenishmentDataLoading}=useFetchDistributorReplenishments(year,month)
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
            <ReplenishmentsDataTable month={month} year={year} setMonth={setMonth} setYear={setYear} columns={REPLENISHMENTS_DIST_COLS} data={replenishmentData?.data||[]}/>
        </DashboardLayout>
    )
}
export default DistributorReplenishments;