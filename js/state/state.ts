import { makeAutoObservable } from "mobx";


class GlobalState {
    counter: number = 0;

    constructor() {
        makeAutoObservable(this);
    }
}

export const globalState = new GlobalState();
