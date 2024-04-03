


import axios from "@/lib/config/axios-instance.ts";
import {useQuery} from "@tanstack/react-query";
import {fetchAllProductsApiResponse} from "@/lib/schema/products.ts";
import TokenService from "@/services/token.service.ts";
import {useCallback} from "react";
const ProductService = () => {
   const company=TokenService.getCompany();
   const user=TokenService.getUser();
    function advTaxPer(p){
        // let adv=0.0;
        // //console.log(p)
        // if(Distributor[0].FILER=='1' && p.ADV_TAX=='T'){
        //     adv=p.ADVTAX_F;
        // }else if(Distributor[0].FILER=='1' && p.ADV_TAX=='F'){
        //     adv=p.ADVTAX_F;
        // }else if(Distributor[0].FILER=='0' && p.ADV_TAX=='T'){
        //     adv=p.ADVTAX_NF;
        // }
        // else if(Distributor[0].FILER=='0' && p.ADV_TAX=='F'){
        //     adv=p.ADVTAX_NF;
        // }
        // return adv;
        return p.ADVTAX_NF;
    }

    // if (Distributor[0].STAXREG==1) {add_surc=3;}else{add_surc=0}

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
                (el) => ({
                    ...el,
                    data: el.data.map((item, index) => ({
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
                        SALESTAXPER: 18,
                        ADDSURC:0,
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
                        ADV_TAX_PER: advTaxPer(item),
                        ADV_TAX_AMOUNT:0,
                        ADDSURC_VALUE:0,
                        GST_VALUE:0
                    })),
                }),
                []
            ),
        });

    };

    return {
        useFetchAllProducts,
        useFetchCompanyProducts
    };
};
export default ProductService;



