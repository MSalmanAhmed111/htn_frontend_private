import { create } from "zustand";

import tokenService from "@/services/token.service.ts";

export type State = {
    isAuthenticated: boolean;
    licenseExpiry:boolean;
    userRole:string|undefined;
    isVerified:boolean;
};

export type Actions = {
    setIsAuthenticated: (isAuthenticated: boolean) => void;
    setLicenseExpiry: (expiry: boolean) => void;
    setRole: (role: string) => void;
    setIsVerified: (verified: boolean) => void;

};
export const useUserStore = create<State & Actions>((set) => ({
    isAuthenticated: !!tokenService.getLocalAccessToken(),
    isVerified:true,
    userRole:tokenService.getUser()?.data?.userType,
    licenseExpiry:tokenService.getUser()?.data.IS_DRUG_LICENSE_EXPIRED||false,
    setLicenseExpiry: (isExpired) => set(() => ({ licenseExpiry: isExpired })),
    setIsAuthenticated: (isAuthenticated) => set(() => ({ isAuthenticated: isAuthenticated })),
    setRole: (role) => set(() => ({ userRole: role })),
    setIsVerified: (isVerified) => set(() => ({ isVerified: isVerified })),
}));