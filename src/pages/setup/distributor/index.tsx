import {DISTRIBUTOR_COLS} from "@/components/modules/setup/distributor/distributor-columns.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import DistributorService from "@/services/distributor.service.tsx";
import tokenService from "@/services/token.service.ts";
import {DistributorDataTable} from "@/components/modules/setup/distributor/distributor-data-table.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {useEffect, useState} from "react";
import {distributorType} from "@/lib/schema/distributor.ts";

const DistributorPage=()=>{
    const {useFetchAllDistributors}=DistributorService()
    const payload={
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    }
    const {data:distributorData,isLoading:isDistributorDataLoading}=useFetchAllDistributors(payload);
    const [distributorState,setDistributorState]=useState<distributorType[]>([]);
    useEffect(()=>{
        if(distributorState){
            setDistributorState(distributorData?.data||[])
        }
    },[isDistributorDataLoading])
    if(isDistributorDataLoading){
        return <LoadingPage/>
    }
  return(
      <DashboardLayout>
          <DistributorDataTable setData={setDistributorState}  columns={DISTRIBUTOR_COLS} data={distributorState}/>
      </DashboardLayout>
  )
}
export default DistributorPage;
