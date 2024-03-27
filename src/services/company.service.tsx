

import axios from "@/lib/config/axios-instance.ts";
import {useQuery} from "@tanstack/react-query";
import {fetchAllCompaniesApiResponse} from "@/lib/schema/company.ts";
const CompanyService = () => {
    const useFetchAllCompanies = () => {
        function fetchAllDesignations(): Promise<fetchAllCompaniesApiResponse> {
            let url = `/api/company`;
            return axios.get(url).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchAllDesignations,
            queryKey: [`company`],
            retry: 0,
        });
    };

    return {
        useFetchAllCompanies
    };
};
export default CompanyService;
