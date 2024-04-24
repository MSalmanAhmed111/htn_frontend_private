"use client";
import {
    bankDetailsSchema,
    fetchBankProfile,
    fetchBankProfileApiResponse
} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import {useEffect, useState} from "react";
import {useProfileStore} from "@/store/profile.store.ts";
import {useUserStore} from "@/store/user.store.ts";
import {useLocation, useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import useBanksColumns from "@/components/modules/profile/bank/bank-columns.tsx";
import {ProfileBanksDataTable} from "@/components/modules/profile/bank/profile-banks-data-table.tsx";
import TokenService from "@/services/token.service.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {USER_ROLES} from "@/lib/enums";
import {fromZodError} from "zod-validation-error";
import {toast} from "sonner";



const BankDetailsForm = ({bank}:{bank:fetchBankProfileApiResponse|undefined}) => {
    const {userRole}=useUserStore();
    const {useHandleCreateBank}=ProfileService();
    const {mutate:handleCreateBank,isPending:isHandleCreateBankPending,isSuccess:isHandleBankAddSuccess}=useHandleCreateBank();
    const navigate=useNavigate();
    const {pathname}=useLocation();
    useEffect(() => {
        if(isHandleBankAddSuccess&&pathname===ROUTE_PATHS.PROFILE_VERIFY){
            navigate(ROUTE_PATHS.LICENSE_VERIFY)
        }
    }, [isHandleBankAddSuccess]);
    const {step,setStep}=useProfileStore();
    const [bankState,setBankState]=useState<fetchBankProfile[]|undefined >(bank?.data)
     const BANK_COLS=useBanksColumns(bankState,setBankState)
    return (
        <div className="w-full mx-auto">
            <div className={"m-auto"}>
                <ProfileBanksDataTable columns={BANK_COLS} data={bankState || []} setData={setBankState}/>
            </div>
            <div className={"flex gap-4 items-center"}>
                <button
                    onClick={() => setStep(step - 1)}
                    className="flex mt-4 justify-center rounded bg-zinc-900 text-white border border-black px-6 py-2 font-medium  hover:bg-opacity-90"
                    type="button"
                >
                    Back
                </button>
                {userRole===USER_ROLES.DISTRIBUTOR&&<button
                    onClick={() => {
                        if(bankState) {
                            const payload={
                                data: bankState?.map((el) => {
                                    return {
                                        bank_name: el.BANK_NAME,
                                        branch_name: el.BRANCH_NAME,
                                        account_number: el.ACCOUNT_NUMBER,
                                        city: el.CITY
                                    }
                                }),
                                userID: TokenService.getUser()?.data.userID || "",
                                comp_code: "002"
                            }
                            const parsedData = bankDetailsSchema.safeParse(payload);
                            if (parsedData.success) {
                                handleCreateBank(payload)
                            } else {
                                const err=fromZodError(parsedData.error)
                                toast.error(err.toString())
                            }
                        }
                    }}
                    className="flex mt-4 justify-center rounded bg-primary border border-primary text-white px-6 py-2 font-medium  hover:bg-opacity-90"
                    type="button"
                    disabled={isHandleCreateBankPending}
                >
                    {isHandleCreateBankPending?<DefaultLoader/>:"Save"}
                </button>}
            </div>
        </div>
    );
};

export default BankDetailsForm;
