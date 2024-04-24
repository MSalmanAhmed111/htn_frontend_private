
import {useQuery} from "@tanstack/react-query";
import axios from "@/lib/config/axios-instance.ts";
import TokenService from "@/services/token.service.ts";
import {claimSearchApiResponse} from "@/lib/schema/claims.ts";

const ClaimsService = () => {
    const useFetchClaimsSearch = (order_status:string,order_type:string,date_from:string|undefined,date_to:string|undefined) => {
        function fetchLogs(): Promise<claimSearchApiResponse> {
            return axios.get(`/api/claim-order/search?comp_code=${TokenService.getCompany()?.COMP_CODE}&order_type=${order_type}&order_status=${order_status}&date_to=${date_to}&date_from=${date_from}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchLogs,
            queryKey: [`claims`,order_status,order_type,date_from,date_to],
            retry: 0,
        });
    };
    return {
     useFetchClaimsSearch
    };
};
export default ClaimsService;
