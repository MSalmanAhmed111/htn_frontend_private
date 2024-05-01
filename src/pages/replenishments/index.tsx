import ReplenishmentService from "@/services/replenishment.service.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import {REPLENISHMENTS_COLS} from "@/components/modules/replenishments/replinishments-columns.tsx";
import {Button} from "@/components/ui/button.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {useState} from "react";

import {ReplenishmentsDataTable} from "@/components/modules/replenishments/replenishments-data-table.tsx";
const ReplenishmentsPage=()=>{
    const [month,setMonth]=useState("04");
    const [year,setYear]=useState("23");
    const {useFetchReplenishments,useHandleGenerateReplenishments}=ReplenishmentService();
    const {data:replenishmentData,isLoading:isReplenishmentDataLoading}=useFetchReplenishments(year,month);
    const {mutate:handleGenerateReplenishment,isPending:isHandleGenerateReplenishmentPending}=useHandleGenerateReplenishments();
    if(isReplenishmentDataLoading){
        return  <DashboardLayout>
            <LoadingPage/>
        </DashboardLayout>
    }
    return(
        <DashboardLayout>
            <div className={"flex justify-between items-center mb-2 w-full"}>
                <h2 className={"font-bold text-zinc-900 dark:text-white text-2xl"}>Replenishments</h2>
                <Button className={"text-white"} disabled={isHandleGenerateReplenishmentPending} onClick={()=>handleGenerateReplenishment()}>
                    {isHandleGenerateReplenishmentPending?<DefaultLoader/>:"Generate"}
                </Button>
            </div>
            <ReplenishmentsDataTable month={month} year={year} setMonth={setMonth} setYear={setYear} columns={REPLENISHMENTS_COLS} data={replenishmentData?.data||[]}/>
        </DashboardLayout>
    )
}
export default ReplenishmentsPage;