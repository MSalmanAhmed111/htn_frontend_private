
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner"
import axios from "@/lib/config/axios-instance.ts";
import { viewError } from "@/lib/helpers";
import { errorType } from "@/lib/types";
import {z} from "zod";
import {authSchema, loginFormSchema} from "@/lib/schema/auth.ts";
import {useNavigate} from "react-router-dom";
import tokenService from "@/services/token.service.ts";
import {useUserStore} from "@/store/user.store.ts";
const AuthService = () => {
    const {setIsAuthenticated,setRole}=useUserStore();
    const useHandleLoginService = () => {
        const navigate=useNavigate();
        function handleLogin(data:z.infer<typeof loginFormSchema>): Promise<z.infer<typeof authSchema>> {
            return axios.post("/api/auth/login", data).then((res) => res.data);
        }
        const onSuccess = async (response:z.infer<typeof authSchema>) => {
            console.log(response.data.userType)
           tokenService.saveLocalAccessToken(response.token);
           tokenService.setTokenRetries(3);
           tokenService.setUser(response);
           setIsAuthenticated(true);
           setRole(response.data.userType);
            toast.success("Login Successfully");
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
