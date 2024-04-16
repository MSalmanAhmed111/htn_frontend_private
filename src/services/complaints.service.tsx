
import axios from "@/lib/config/axios-instance.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {z} from "zod";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import {complaintFormSchema, fetchAlLComplaintsApiResponse} from "@/lib/schema/complaints.ts";
const ComplaintService = () => {
    const queryClient=useQueryClient();
    const useFetchAllComplaints = (dist_code:string,comp_code:string,status:string) => {
        function fetchAllComplaints(): Promise<fetchAlLComplaintsApiResponse> {
            let url = `/api/query/all?dist_code=${dist_code}&comp_code=${comp_code}`;
            if(status!=""){
                url+=`&status=${status}`
            }
            return axios.get(url).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchAllComplaints,
            queryKey: [`query`,dist_code,comp_code,status],
            retry: 0,
        });
    };
    const useHandleCreateComplaint = () => {
        function handleSaveCategory(data:FormData): Promise<z.infer<typeof complaintFormSchema>> {
            return axios.post("/api/query/", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Query Created Successfully");
            await queryClient.invalidateQueries({queryKey:["query"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleSaveCategory,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useHandleUpdateComplaintStatus = () => {
        function handleSaveCategory(data:{qry_id:string;status:string;comment:string}): Promise<z.infer<typeof complaintFormSchema>> {
            return axios.put("/api/query/status/", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Query Status Updated Successfully");
            await queryClient.invalidateQueries({queryKey:["query"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleSaveCategory,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    return {
        useFetchAllComplaints,
        useHandleCreateComplaint,
        useHandleUpdateComplaintStatus
    };
};
export default ComplaintService;
