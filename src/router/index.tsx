import { Navigate, Route, Routes } from "react-router-dom";

import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import {UNPROTECTED_ROUTES, DISTRIBUTOR_ROUTES, ADMIN_ROUTES, UNVERIFIED_ROUTES} from "@/lib/constants/routes.tsx";
import AuthGuard from "./auth-guard";
import {useUserStore} from "@/store/user.store.ts";
import tokenService from "@/services/token.service.ts";
import TokenService from "@/services/token.service.ts";
import {USER_ROLES} from "@/lib/enums";
import {Suspense} from "react";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";


const redirectToUnverifiedRoute=()=>{
    const user=TokenService.getUser();
    const licenseComplete=user?.data.IS_DRUG_LICENSE_COMPLETED
    const profileComplete=user?.data.IS_PROFILE_COMPLETED&&user?.data.IS_BANK_DETAILS_ADDED&&user?.data.IS_STAFF_INFO_ADDED&&user?.data.IS_BUSINESS_TURNOVER_DETAILS_ADDED
    if(!profileComplete){
        return ROUTE_PATHS.PROFILE_VERIFY;
    }
    else if(!licenseComplete){
        return ROUTE_PATHS.LICENSE_VERIFY;
    }
    else{
        return ROUTE_PATHS.PENDING;
    }
}

export default function AllRoutes() {
    const { isAuthenticated } = useUserStore();
    const company=tokenService.getCompany();
    const user=tokenService.getUser();
    const isVerified=user?.data.userType===USER_ROLES.ADMIN||(user?.data.IS_PROFILE_VERIFIED&&user.data.IS_DRUG_LICENSE_VERIFIED);
    return (
        <>
            <Routes>
                {UNPROTECTED_ROUTES.map((route, index) => (
                    <Route
                        key={index}
                        path={route.path}
                        element={
                            <AuthGuard
                                isRouteAccessible={!isAuthenticated}
                                redirectRoute={company?ROUTE_PATHS.HOME_PAGE:ROUTE_PATHS.COMPANY_SELECT}
                                component={<Suspense fallback={<LoadingPage/>}>
                                    {route.element}
                                </Suspense>}
                            />
                        }
                    ></Route>
                ))}
                {UNVERIFIED_ROUTES.map((route, index) => (
                    <Route
                        key={index}
                        path={route.path}
                        element={
                            <AuthGuard
                                isRouteAccessible={!isVerified&&isAuthenticated}
                                redirectRoute={company?ROUTE_PATHS.HOME_PAGE:ROUTE_PATHS.COMPANY_SELECT}
                                component={<Suspense fallback={<LoadingPage/>}>
                                    {route.element}
                                </Suspense>}
                            />
                        }
                    ></Route>
                ))}
                {DISTRIBUTOR_ROUTES.map((route, index) => (
                    <Route
                        key={index}
                        path={route.path}
                        element={
                            <AuthGuard
                                isRouteAccessible={isAuthenticated&&!!isVerified}
                                redirectRoute={!isAuthenticated?ROUTE_PATHS.LOGIN_PAGE:redirectToUnverifiedRoute()}
                                component={<Suspense fallback={<DashboardLayout><LoadingPage/></DashboardLayout>}>
                                    {route.element}
                                </Suspense>}
                            />
                        }
                    ></Route>
                ))}
                {ADMIN_ROUTES.map((route, index) => (
                    <Route
                        key={index}
                        path={route.path}
                        element={
                            <AuthGuard
                                isRouteAccessible={isAuthenticated}
                                redirectRoute={ROUTE_PATHS.LOGIN_PAGE}
                                component={
                                <Suspense fallback={<DashboardLayout><LoadingPage/></DashboardLayout>}>
                                    {route.element}
                                </Suspense>
                            }
                            />
                        }
                    ></Route>
                ))}
                <Route path="*" element={<Navigate to={ROUTE_PATHS.LOGIN_PAGE} />} />
            </Routes>
        </>
    );
}
