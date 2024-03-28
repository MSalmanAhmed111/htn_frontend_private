
import axios from "@/lib/config/axios-instance.ts";
import {useQuery} from "@tanstack/react-query";
const ActivityService = () => {

    const useFetchActivityLogs = () => {
        function fetchLogs(): Promise<fetchAllActivityLogsApiResponse> {
            return axios.get("/api/logs/get-all").then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchLogs,
            queryKey: [`logs`],
            retry: 0,
        });
    };

    return {
        useFetchActivityLogs
    };
};
export default ActivityService;
