
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner"
import axios from "@/lib/config/axios-instance";
import { viewError } from "@/lib/helpers";
import { errorType } from "@/lib/types";
import {z} from "zod";
import {authSchema, loginFormSchema} from "@/lib/schema/auth.ts";
import {useNavigate} from "react-router-dom";
import tokenService from "@/services/token.service.ts";
const CampaignService = () => {
    const useHandleLoginService = () => {
        const navigate=useNavigate();
        function handleLogin(data:z.infer<typeof loginFormSchema>): Promise<z.infer<typeof authSchema>> {
            return axios.post("/api/auth/login", data).then((res) => res.data);
        }
        const onSuccess = async (response:z.infer<typeof authSchema>) => {
           tokenService.saveLocalAccessToken(response.token);
           tokenService.setTokenRetries(3);
           tokenService.setUser(response)
            toast.success("Login Successfully");
           navigate("/");
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error));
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
export default CampaignService;
