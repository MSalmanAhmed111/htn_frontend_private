
export const BASE_URL="https://d411-39-34-144-194.ngrok-free.app"


export const MONTHS = [
    { name: 'January', number: "01" },
    { name: 'February', number: "02" },
    { name: 'March', number: "03" },
    { name: 'April', number: "04" },
    { name: 'May', number: "05" },
    { name: 'June', number: "06" },
    { name: 'July', number: "07" },
    { name: 'August', number: "08" },
    { name: 'September', number: "09" },
    { name: 'October', number: "10" },
    { name: 'November', number: "11" },
    { name: 'December', number: "12" }
];

export function makeid(length:number) {
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() *
            charactersLength));
    }
    return result;
}


export const MEDIA_BASEURL=`${BASE_URL}/uploads`

export const NON_BANK_PAYMENTS=["Tax Challans","Credit Note","CN","TAX"];

export const FORM_NO=[
    {
        title:"7A",
        value:"7A"
    },
    {
        title:"9",
        value:"9"
    },
    {
        title:"10",
        value:"10"
    },
    {
        title:"11",
        value:"11"
    },
    {
        title:"12",
        value:"12"
    }
]

export const DRUG_LICENSE_NATURE=[
    {
        value:"Wholesale/Distrbution",
        title:"Wholesale/Distrbution"
    },
    {
        value:"Narcotics",
        title:"Narcotics"
    },
    {
        value:"Live Stock Vet Medicine",
        title:"Live Stock Vet Medicine"
    },
    {
        value:"Pharmacy",
        title:"Pharmacy"
    }
]