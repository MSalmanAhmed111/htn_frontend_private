


import axios from "@/lib/config/axios-instance.ts";
import {useQuery} from "@tanstack/react-query";
import {fetchAllProductsApiResponse} from "@/lib/schema/products.ts";
const ProductService = () => {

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

    return {
        useFetchAllProducts
    };
};
export default ProductService;
