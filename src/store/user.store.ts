import { create } from "zustand";

import tokenService from "@/services/token.service.ts";

export type State = {
    isAuthenticated: boolean;
    userRole:string|undefined;
};

export type Actions = {
    setIsAuthenticated: (isAuthenticated: boolean) => void;
    setRole: (role: string) => void;

};
export const useUserStore = create<State & Actions>((set) => ({
    isAuthenticated: !!tokenService.getLocalAccessToken(),
    userRole:tokenService.getUser()?.data.userType,
    setIsAuthenticated: (isAuthenticated) => set(() => ({ isAuthenticated: isAuthenticated })),
    setRole: (role) => set(() => ({ userRole: role })),
}));