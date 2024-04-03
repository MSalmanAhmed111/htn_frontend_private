import { Navigate, Route, Routes } from "react-router-dom";

import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import {UNPROTECTED_ROUTES, DISTRIBUTOR_ROUTES, ADMIN_ROUTES, UNVERIFIED_ROUTES} from "@/lib/constants/routes.tsx";
import AuthGuard from "./auth-guard";
import {useUserStore} from "@/store/user.store.ts";
import tokenService from "@/services/token.service.ts";

export default function AllRoutes() {
    const { isAuthenticated } = useUserStore();
    const company=tokenService.getCompany();
    const isVerified=true;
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
                                component={route.element}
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
                                isRouteAccessible={!isVerified}
                                redirectRoute={company?ROUTE_PATHS.HOME_PAGE:ROUTE_PATHS.COMPANY_SELECT}
                                component={route.element}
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
                                isRouteAccessible={isAuthenticated&&isVerified}
                                redirectRoute={!isAuthenticated?ROUTE_PATHS.LOGIN_PAGE:ROUTE_PATHS.PROFILE_VERIFY}
                                component={route.element}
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
                                isRouteAccessible={isAuthenticated&&isVerified}
                                redirectRoute={!isAuthenticated?ROUTE_PATHS.LOGIN_PAGE:ROUTE_PATHS.PROFILE_VERIFY}
                                component={route.element}
                            />
                        }
                    ></Route>
                ))}
                <Route path="*" element={<Navigate to={ROUTE_PATHS.LOGIN_PAGE} />} />
            </Routes>
        </>
    );
}
