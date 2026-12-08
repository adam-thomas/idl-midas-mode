

import React, { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useNavigate } from "@tanstack/react-router";

import { globalState, Team } from "../state/state";
import { runInAction } from "mobx";


interface IDLSeasonData {
    teams: [{
        name: string,
        members: [{username: string}],
    }];
}


export const LoadingScreen = observer(() => {
    /**
     * Retrieve season data from idl-uk.com.
     * Huge shout out to Moose (https://github.com/PlainOldMoose) for building
     * and providing the site!
     */
    const navigate = useNavigate();    

    useEffect(() => {
        const fetchData = async () => {
            // TODO: This is an arbitrary example season. Fill in a Midas Mode season and/or
            //   add a season selector to the UI.
            const url = "https://idl-uk.com/api/seasons/b8dff9d0-6cc1-40c2-9a85-91113979af79";
            const seasonData = await (await fetch(url)).json() as IDLSeasonData;

            runInAction(() => {
                for (const teamData of seasonData.teams) {
                    const team = new Team();
                    team.name = teamData.name;
                    team.players = teamData.members.map((p) => p.username) as typeof team.players;
    
                    globalState.allTeams.push(team);
                }
            });
            
            navigate({ to: "/teams" });
        };

        fetchData();
    }, []);

    return (
        <div id="page-loading">
            Loading...
        </div>
    );
});
