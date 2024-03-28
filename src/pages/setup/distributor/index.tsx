import {DISTRIBUTOR_COLS} from "@/components/modules/setup/distributor/distributor-columns.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import DistributorService from "@/services/distributor.service.tsx";
import tokenService from "@/services/token.service.ts";
import {DistributorDataTable} from "@/components/modules/setup/distributor/distributor-data-table.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";

const DistributorPage=()=>{
    const {useFetchAllDistributors}=DistributorService()
    const payload={
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    }
    const {data:distributorData,isLoading:isDistributorDataLoading}=useFetchAllDistributors(payload);
    if(isDistributorDataLoading){
        return <LoadingPage/>
    }
  return(
      <DashboardLayout>
          <DistributorDataTable columns={DISTRIBUTOR_COLS} data={distributorData?.data||[]}/>
      </DashboardLayout>
  )
}
export default DistributorPage;
