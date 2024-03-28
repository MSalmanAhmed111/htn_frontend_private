import { create } from "zustand";


export type State = {
    step: number;
};

export type Actions = {
    setStep: (step: number) => void;
};
export const useProfileStore = create<State & Actions>((set) => ({
    step:0,
    setStep: (step) => set(() => ({ step: step })),
}));