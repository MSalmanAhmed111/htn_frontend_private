import {productType} from "@/lib/schema/products.ts";

const Distributor=[{FILER:"1",STAXREG:1}]

class TaxService {
    advanceTaxPercentage=(product:productType)=>{
        let adv=0.0;
        //console.log(p)
        if(Distributor[0].FILER=='1' && product.ADV_TAX=='T'){
            adv=Number(product.ADVTAX_F);
        }else if(Distributor[0].FILER=='1' && product.ADV_TAX=='F'){
            adv=Number(product.ADVTAX_F);
        }else if(Distributor[0].FILER=='0' &&product.ADV_TAX=='T'){
            adv=Number(product.ADVTAX_NF);
        }
        else if(Distributor[0].FILER=='0' && product.ADV_TAX=='F'){
            adv=Number(product.ADVTAX_NF);
        }
        return adv;
    }
    additionalSurcharge=()=>{
        if (Distributor[0].STAXREG==1)
            return 3;
        else
            return 0;
    }

}
export default new TaxService();
