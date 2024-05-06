



import axios from "@/lib/config/axios-instance.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {categorySchema, fetchAllCategoriesApiResponse} from "@/lib/schema/category.ts";
import {z} from "zod";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
const CategoryService = () => {
    const queryClient=useQueryClient();
    const useFetchAllCategories = (categoryType:string) => {
        function fetchAllProducts(): Promise<fetchAllCategoriesApiResponse> {
            let url = `/api/category/all`;
            if(categoryType){
                url+=`?category_type=${categoryType}`
            }
            return axios.get(url).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchAllProducts,
            queryKey: [`categories`,categoryType],
            retry: 0,
        });
    };
    const useHandleSaveCategory = () => {
        function handleSaveCategory(data:z.infer<typeof categorySchema>): Promise<z.infer<typeof categorySchema>> {
            return axios.post("/api/category/", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Category Saved Successfully");
            await queryClient.invalidateQueries({queryKey:["categories"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleSaveCategory,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    return {
        useFetchAllCategories,
        useHandleSaveCategory
    };
};
export default CategoryService;
