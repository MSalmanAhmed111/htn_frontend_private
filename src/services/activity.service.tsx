
import axios from "@/lib/config/axios-instance.ts";
import {useQuery} from "@tanstack/react-query";
const ActivityService = () => {

    const useFetchActivityLogs = (selectedDistributor?:string,from?:string|undefined,to?:string|undefined) => {
        function fetchLogs(): Promise<fetchAllActivityLogsApiResponse> {
            return axios.get(`/api/logs/get-all?query=${selectedDistributor??""}${from?`&start_date=${from?.split("T")[0]}`:""}${to?`&end_date=${to?.split("T")[0]}`:""}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchLogs,
            queryKey: [`logs`,selectedDistributor,from,to],
            retry: 0,
        });
    };

    return {
        useFetchActivityLogs
    };
};
export default ActivityService;
