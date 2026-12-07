import { makeAutoObservable } from "mobx";


export class Team {
    name: string = "";
    points: number = 0;
    players: [string, string, string, string, string] = ["", "", "", "", ""];

    constructor() {
        makeAutoObservable(this);
    }
}


class GlobalState {
    teams: [Team, Team] = [new Team(), new Team()];

    constructor() {
        makeAutoObservable(this);
    }
}

export const globalState = new GlobalState();
