
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner"
import axios from "@/lib/config/axios-instance.ts";
import { viewError } from "@/lib/helpers";
import { errorType } from "@/lib/types";
import {z} from "zod";
import {loginApiResponse, loginFormSchema} from "@/lib/schema/auth.ts";
import {useNavigate} from "react-router-dom";
import tokenService from "@/services/token.service.ts";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
const AuthService = () => {
    const {setIsAuthenticated,setRole,setLicenseExpiry}=useUserStore();
    const useHandleLoginService = () => {
        const navigate=useNavigate();
        function handleLogin(data:z.infer<typeof loginFormSchema>): Promise<loginApiResponse> {
            return axios.post("/api/auth/login", data).then((res) => res.data);
        }
        const onSuccess = async (response:loginApiResponse) => {
            // const verified=response.data.IS_PROFILE_VERIFIED&&response.data.IS_DRUG_LICENSE_VERIFIED&&response.data.IS_PROFILE_COMPLETED&&response.data.IS_BANK_DETAILS_ADDED&&response.data.IS_STAFF_INFO_ADDED&&response.data.IS_BUSINESS_TURNOVER_DETAILS_ADDED&&response.data.IS_DRUG_LICENSE_COMPLETED;
            const licensePending=!response.data.IS_DRUG_LICENSE_VERIFIED&&response.data.IS_DRUG_LICENSE_COMPLETED;
            const profilePending=!response.data.IS_PROFILE_VERIFIED&&response.data.IS_PROFILE_COMPLETED&&response.data.IS_PROFILE_COMPLETED&&response.data.IS_BANK_DETAILS_ADDED&&response.data.IS_STAFF_INFO_ADDED&&response.data.IS_BUSINESS_TURNOVER_DETAILS_ADDED;
            const licenseComplete=response.data.IS_DRUG_LICENSE_COMPLETED
            const profileComplete=response.data.IS_PROFILE_COMPLETED&&response.data.IS_BANK_DETAILS_ADDED&&response.data.IS_STAFF_INFO_ADDED&&response.data.IS_BUSINESS_TURNOVER_DETAILS_ADDED
            console.log(response.data.userType)
           tokenService.saveLocalAccessToken(response.token);
           tokenService.setTokenRetries(3);
           tokenService.setUser(response);
           setIsAuthenticated(true);
           setRole(response.data.userType);
           setLicenseExpiry(response.data.IS_DRUG_LICENSE_EXPIRED);
            toast.success("Login Successfully");
            if(response.data.userType===USER_ROLES.DISTRIBUTOR){
                if(!profileComplete){
                    navigate(ROUTE_PATHS.PROFILE_VERIFY);
                    console.log("1")
                }
                else if(!licenseComplete){
                    navigate(ROUTE_PATHS.LICENSE_VERIFY);
                    console.log("2")
                }
                else if (profilePending||licensePending){
                    navigate("/auth/pending");
                    console.log("3")
                }
                else{
                    navigate("/company-select");
                    console.log("4")
                }
            }
            else{
                navigate("/company-select");
            }
            navigate("/company-select");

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
       useHandleLoginService
    };
};
export default AuthService;
