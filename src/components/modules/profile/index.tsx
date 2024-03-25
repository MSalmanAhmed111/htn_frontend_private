import { Stepper} from 'react-form-stepper';
import {useState} from "react";
import GeneralInfoForm from "@/components/modules/profile/general-info.tsx";

const steps = [
    { label: 'User details' },
    { label: 'Payment' },
    { label: 'Booking confirmation' },
];
const ProfileStepper=()=>{

    const [ activeStep, setActiveStep ] = useState(0);

    function getSectionComponent() {

        switch(activeStep) {
            case 0: return <GeneralInfoForm/>;
            case 1: return <GeneralInfoForm/>;
            case 2: return <GeneralInfoForm/>;
            default: return null;
        }
    }
    return (
        <div>
            <Stepper
                steps={steps}
                activeStep={activeStep}/>
            <div style={{padding: '20px'}}>
                {getSectionComponent()}
                {(activeStep !== 0 && activeStep !== steps.length - 1)
                    && <button onClick={() => setActiveStep(activeStep - 1)}>Previous</button>
                }
                {activeStep !== steps.length - 1
                    && <button onClick={() => setActiveStep(activeStep + 1)}>Next</button>
                }
            </div>
        </div>
    )
}
export default ProfileStepper;
