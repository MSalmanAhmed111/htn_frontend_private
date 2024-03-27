import { Navigate, Route, Routes } from "react-router-dom";

import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import {UNPROTECTED_ROUTES,DISTRIBUTOR_ROUTES,ADMIN_ROUTES} from "@/lib/constants/routes.tsx";
import AuthGuard from "./auth-guard";
import {useUserStore} from "@/store/user.store.ts";
import tokenService from "@/services/token.service.ts";

export default function AllRoutes() {
    const { isAuthenticated } = useUserStore();
    const company=tokenService.getCompany();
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
                {DISTRIBUTOR_ROUTES.map((route, index) => (
                    <Route
                        key={index}
                        path={route.path}
                        element={
                            <AuthGuard
                                isRouteAccessible={isAuthenticated}
                                redirectRoute={ROUTE_PATHS.LOGIN_PAGE}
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
                                isRouteAccessible={isAuthenticated}
                                redirectRoute={ROUTE_PATHS.LOGIN_PAGE}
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
