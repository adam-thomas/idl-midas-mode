import { makeAutoObservable, reaction } from "mobx";


export class Team {
    name: string = "";
    coins: number = 0;
    players: [string, string, string, string, string] = ["", "", "", "", ""];

    constructor() {
        makeAutoObservable(this);
    }
}


class GlobalState {
    teams: [Team, Team] = [new Team(), new Team()];
    allTeams: Record<string, Team> = {};

    isLoaded: boolean = false;

    constructor() {
        makeAutoObservable(this);

        // If any previous data for this page is cached in local storage, retrieve
        // it and apply it to the state.
        const localStorageData = window.localStorage.getItem("midasData")
        if (localStorageData !== null) {
            Object.assign(this, JSON.parse(localStorageData));
        }

        // Automatically serialise state changes back out to local storage.
        reaction(() => {
            return JSON.stringify({
                teams: this.teams,
            });
        }, (dataToSave) => {
            window.localStorage.setItem("midasData", dataToSave);
            console.log("Saved");
        });
    }


}

export const globalState = new GlobalState();
