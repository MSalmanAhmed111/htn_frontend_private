
import {DataTable} from "@/components/ui/data-table.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import CompanyService from "@/services/company.service.tsx";
import {COMPANY_COLS} from "@/components/modules/setup/company/company-columns.tsx";
const CompanyPage=()=>{
    const {useFetchAllCompanies}=CompanyService();
    const {data:companyData,isLoading:isCompanyDataLoading}=useFetchAllCompanies()
    return(
        <DashboardLayout>
                {companyData&&!isCompanyDataLoading&&<DataTable columns={COMPANY_COLS} data={companyData?.data}/>}

        </DashboardLayout>
    )
}
export default CompanyPage;
