
import axios from "@/lib/config/axios-instance.ts";
import {useQuery} from "@tanstack/react-query";
import {claimProductType, fetchAllProductsApiResponse} from "@/lib/schema/products.ts";
import TokenService from "@/services/token.service.ts";
import {useCallback} from "react";
import TaxService from "@/services/orders/tax.service.tsx";
const ProductService = () => {
   const company=TokenService.getCompany();
   const user=TokenService.getUser();
    const useFetchAllProducts = (data:{comp_code:string|undefined}) => {
        function fetchProfile(): Promise<fetchAllProductsApiResponse> {
            return axios.post("/api/product", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            enabled:!!data.comp_code,
            queryKey: [`products`],
            retry: 0,
        });
    };
    const useFetchClaimProducts = (data:{comp_code:string|undefined}) => {
        function fetchProfile(): Promise<{data:claimProductType[]}> {
            return axios.get(`/api/product/by-batch?comp_code=${data.comp_code}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            enabled:!!data.comp_code,
            queryKey: [`claim-products`,data.comp_code],
            retry: 0,
            select: useCallback(
                (el:fetchAllProductsApiResponse) => ({
                    ...el,
                    data: el.data.map((item) => ({
                        PRODUCT:item.CODE,
                        BATCHNO:"",
                        EXPIRYDATE:"",
                        ORD_QTY:"",
                        MSTR_CRTN:"",
                        PACK_SIZE:"",
                        RATE:item.DP,
                        VALUE:"",
                        INVOICE_NO:"",
                        REMARKS:"",
                        COMP_CODE:item.COMP_CODE
                    })),
                }),
                []
            ),
        });
    };
    const useFetchCompanyProducts = (data:{comp_code:string|undefined}) => {
        const comp_code=TokenService.getCompany()?.COMP_CODE;
        function fetchProfile(): Promise<fetchAllProductsApiResponse> {
            return axios.post(`/api/product?comp_code=${comp_code}`, data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            enabled:!!data.comp_code,
            queryKey: [`comp-products`],
            retry: 0,
            select: useCallback(
                (el:fetchAllProductsApiResponse) => ({
                    ...el,
                    data: el.data.map((item) => ({
                        COMP_CODE:company?.COMP_CODE,
                        DIST:user?.data.code,
                        YEAR: 0,
                        MON:'',
                        CLAIM_COMP_CODE:'',
                        SEQ_ID:1 ,
                        PRODUCT:item.CODE ,
                        MSTR_CRTN: item.SPRDPACK,
                        PACK_SIZE:item.SPRDPACK,
                        RATE: item.DP,
                        ORD_QTY:0,
                        VALUE:0,
                        DSIT_ORDR_VALUE:0,
                        DIST_ORDR_QTY:0,
                        SALESTAXPER: item.SALESTAXPER,
                        // ADDSURC:TaxService.additionalSurcharge(),
                        ADDSURC:item.ADDSURC,
                        TOT_QTY:0,
                        TOT_VALUE:0,
                        TOT_APPCLAIM_QTY:0,
                        TOT_APPCLAIM_VALUE:0,
                        TOT_REJCLAIM_QTY:0,
                        TOT_REKCLAIM_VALUE:0,
                        CREATED_BY:'',
                        CREATED_DATE:new Date(),
                        MODIFIED_BY:'',
                        MODIFIED_DATE:new Date(),
                        TRN_DATE:new Date(),
                        DOCNO:-1,
                        PRODUCT_NAME:item.NAME ,
                        ADV_TAX_PER: TaxService.advanceTaxPercentage(item),
                        ADV_TAX_AMOUNT:0,
                        // ADDSURC_VALUE:0,
                        // GST_VALUE:0
                    })),
                }),
                []
            ),
        });

    };
    return {
        useFetchAllProducts,
        useFetchCompanyProducts,
        useFetchClaimProducts
    };
};
export default ProductService;



