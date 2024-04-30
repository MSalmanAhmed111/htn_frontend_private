import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axios from "@/lib/config/axios-instance";
import {z} from "zod";
import {
    approveDrugLicenseType,
    bankDetailsSchema,
    businessTurnoverSchema, drugLicenseFormSchema,
    fetchAllBusinessTurnoverApiResponse,
    fetchAllIdentitesApiResponse, fetchAllLicenseApiRes,
    fetchAllStaffApiResponse,
    fetchBankProfileApiResponse,
    generalProfileFormSchema,
    identitySchema,
    profileDataApiResponse, staffDetailsSchema, structuringFormSchema, structuringType
} from "@/lib/schema/profile.ts";
import {toast} from "sonner";
import {errorType, userPayloadType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import {useLocation, useSearchParams} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
const ProfileService = () => {
    const queryClient=useQueryClient();
    const {pathname}=useLocation();
    const [searchParams,setSearchParams]=useSearchParams();
    const useFetchProfileData = (data:userPayloadType) => {
        function fetchProfile(): Promise<profileDataApiResponse> {
            return axios.post("/api/distributor/get-profile", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            enabled:!!data.USER_ID,
            queryKey: [`distributor-profile`,data.USER_ID],
            retry: 0,
        });
    };
    const useFetchGetBankDetails = (data:userPayloadType) => {
        function fetchProfile(): Promise<fetchBankProfileApiResponse> {
            return axios.post("/api/distributor/get-bank", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`distributor-bank`,data.USER_ID],
            enabled:!!data.USER_ID,
            retry: 0,
        });
    };
    const useFetchIdentityDetails = (data:userPayloadType) => {
        function fetchProfile(): Promise<fetchAllIdentitesApiResponse> {
            return axios.post("/api/distributor/get-identities", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            enabled:!!data.USER_ID,
            queryKey: [`distributor-identity`,data.USER_ID],
            retry: 0,
        });
    };
    const useFetchBusinessTurnoverDetails = (data:userPayloadType) => {
        function fetchProfile(): Promise<fetchAllBusinessTurnoverApiResponse> {
            return axios.post("/api/distributor/get-business-turnover-info", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`distributor-turnover`,data.USER_ID],
            enabled:!!data.USER_ID,
            retry: 0,
        });
    };
    const useFetchStaffInfo = (data:userPayloadType) => {
        function fetchProfile(): Promise<fetchAllStaffApiResponse> {
            return axios.post("/api/distributor/get-distribution-staff-info", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`distributor-staff`,data.USER_ID],
            retry: 0,
        });
    };
    const useFetchStructuringInfo = (data:userPayloadType) => {
        function fetchProfile(): Promise<structuringType> {
            return axios.post("/api/distributor/get-hilton-sales-n-structuring-info", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`structuring`,data.USER_ID],
            retry: 0,
        });
    };
    const useHandleCreateProfile = () => {
        function handleLogin(data:z.infer<typeof generalProfileFormSchema>): Promise<z.infer<typeof generalProfileFormSchema>> {
            return axios.post("/api/distributor/save-profile", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Profile Updated Successfully");
            if(pathname!==ROUTE_PATHS.PROFILE_VERIFY){
                await queryClient.invalidateQueries({queryKey:["distributor-profile"]})
            }
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useHandleCreateBank = () => {
        function handleLogin(data:z.infer<typeof bankDetailsSchema>): Promise<z.infer<typeof bankDetailsSchema>> {
            return axios.post("/api/distributor/save-bank", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Bank Details Updated Successfully");
            if(pathname!==ROUTE_PATHS.PROFILE_VERIFY){
                await queryClient.invalidateQueries({queryKey:["distributor-bank"]})
            }
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };

    const useHandleCreateIdentity = () => {
        function handleLogin(data:z.infer<typeof identitySchema>): Promise<z.infer<typeof identitySchema>> {
            return axios.post("/api/distributor/save-identities", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Identity Details Updated Successfully");
            if(pathname!==ROUTE_PATHS.PROFILE_VERIFY){
                await queryClient.invalidateQueries({queryKey:["distributor-identity"]})
            }

        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useHandleCreateBusinessTurnover = () => {
        function handleLogin(data:z.infer<typeof businessTurnoverSchema>): Promise<z.infer<typeof businessTurnoverSchema>> {
            return axios.post("/api/distributor/save-business-turnover-info", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Identity Details Updated Successfully");
            if(pathname!==ROUTE_PATHS.PROFILE_VERIFY){
                await queryClient.invalidateQueries({queryKey:["distributor-turnover"]})
            }
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };

    const useHandleCreateStaff = () => {
        function handleLogin(data:z.infer<typeof staffDetailsSchema>): Promise<z.infer<typeof staffDetailsSchema>> {
            return axios.post("/api/distributor/save-distribution-staff-info", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Staff Updated Successfully");
            if(pathname!==ROUTE_PATHS.PROFILE_VERIFY){
                await queryClient.invalidateQueries({queryKey:["distributor-staff"]})
            }
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useFetchDrugLicense = (data:{COMP_CODE:string|undefined;USER_ID:string|undefined}) => {
        function fetchDrugLicense(): Promise<fetchAllLicenseApiRes> {
            return axios.post("/api/distributor/get-drug-license", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchDrugLicense,
            queryKey: [`drug-license`,data.USER_ID,data.COMP_CODE],
            enabled:!!data.COMP_CODE&&!!data.USER_ID,
            retry: 0,
        });
    };
    const useFetchDrugLicenseDetails = (id:string|null) => {
        function fetchDrugLicense(): Promise<fetchAllLicenseApiRes> {
            return axios.get(`/api/drug/details?id=${id}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchDrugLicense,
            queryKey: [`drug-license`,id],
            enabled:!!id,
            retry: 0,
        });
    };
    const useHandleAddDrugLicense = () => {
        function handleLogin(data:z.infer<typeof drugLicenseFormSchema>): Promise<fetchAllLicenseApiRes> {
            const mutatedData={
                ...data,
                data:[data.data]
            }
            return axios.post("/api/distributor/save-drug-license", mutatedData).then((res) => res.data);
        }
        const onSuccess = async (response:fetchAllLicenseApiRes) => {
            toast.success("Drug License Added Successfully");
            await queryClient.invalidateQueries({queryKey:["drug-license"]})
            searchParams.set("ID", response.data[0].ID);
            setSearchParams(searchParams);
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };

    const useHandleApproveDrugLicense = () => {
        function handleLogin(data:approveDrugLicenseType): Promise<any> {
            return axios.post("/api/drug/approve-license", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Drug License Status Updated Successfully");
            await queryClient.invalidateQueries({queryKey:["drug-license"]})

        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useHandleApproveUserProfile = () => {
        function handleLogin(data:{id:string;status:string;}): Promise<any> {
            return axios.post("/api/distributor/save_profile_status", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Profile Approved Successfully");
            await queryClient.invalidateQueries({queryKey:["drug-license"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useHandleSaveStructuringInfo = () => {
        function handleLogin(data:z.infer<typeof structuringFormSchema>): Promise<z.infer<typeof structuringFormSchema>> {
            return axios.post("/api/distributor/save-hilton-sales-n-structuring-info", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Structuring Info Updated Successfully");
           if(pathname!==ROUTE_PATHS.PROFILE_VERIFY){
               await queryClient.invalidateQueries({queryKey:["structuring"]})
           }
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    return {
        useFetchProfileData,
        useHandleCreateProfile,
        useFetchGetBankDetails,
        useHandleCreateBank,
        useFetchIdentityDetails,
        useHandleCreateIdentity,
        useFetchBusinessTurnoverDetails,
        useHandleCreateBusinessTurnover,
        useFetchStaffInfo,
        useHandleCreateStaff,
        useFetchDrugLicense,
        useHandleAddDrugLicense,
        useHandleApproveDrugLicense,
        useHandleApproveUserProfile,
        useFetchStructuringInfo,
        useHandleSaveStructuringInfo,
        useFetchDrugLicenseDetails
    };
};
export default ProfileService;
