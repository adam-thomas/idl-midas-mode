import { create } from "zustand";


export interface GlobalState {
    counter: number;
    increment: () => void;
}


export const useGlobalState = create<GlobalState>()((set) => ({
    counter: 0,
    increment: () => set( (s) => ({ counter: s.counter + 1 }) ),
}))
