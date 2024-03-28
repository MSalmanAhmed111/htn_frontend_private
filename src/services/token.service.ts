"use client";
import Cookies from "js-cookie";

import {cookieAuth,cookieRefresh,cookieUserData,tokenRetries} from "@/lib/constants/cookies";
import {z} from "zod";
import {authSchema} from "@/lib/schema/auth.ts";
import {companySchema} from "@/lib/schema/company.ts";
type userDataType=z.infer<typeof authSchema>;
class TokenService {
    getLocalAccessToken = () => {
        return Cookies.get(cookieAuth);
    };
    saveLocalAccessToken = (token: string) => {
        Cookies.set(cookieAuth, token, { sameSite: "strict" });
    };
    getLanguage = () => {
        return Cookies.get("NEXT_LOCALE");
    };
    getLocalRefreshToken = () => {
        return Cookies.get(cookieRefresh);
    };
    saveLocalRefreshToken = (token: string) => {
        Cookies.set(cookieRefresh, token);
    };
    getUser = (): null | userDataType => {
        const userData = Cookies.get(cookieUserData);
        if (typeof window !== "undefined" && !!userData) {
            return JSON.parse(userData);
        }
        return null;
    };
    getCompany = (): null | z.infer<typeof companySchema> => {
        const userData = Cookies.get("company");
        if (typeof window !== "undefined" && !!userData) {
            return JSON.parse(userData);
        }
        return null;
    };
    setUser = (user: userDataType) => {
        Cookies.set(cookieUserData, JSON.stringify(user));
    };
    updateUser = <T extends keyof userDataType>(
        key: T,
        value: userDataType[T],
    ) => {
        const userObject = this.getUser();
        if (userObject) {
            userObject[key] = value;
            this.setUser(userObject);
        } else {
            throw new Error("Error");
        }
    };
    setTokenRetries = (retries: number) => {
        Cookies.set(tokenRetries, retries.toString());
    };
    getTokenRetries = () => {
        return parseInt(Cookies.get(tokenRetries) || "");
    };
    clearStorage = () => {
        Cookies.remove(cookieAuth);
        Cookies.remove(cookieUserData);
        Cookies.remove(tokenRetries);
        Cookies.remove("company");

    };
}
export default new TokenService();
