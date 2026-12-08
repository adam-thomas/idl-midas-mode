

import React, { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useNavigate } from "@tanstack/react-router";

import { globalState, Team } from "../state/state";
import { runInAction } from "mobx";


interface IDLSeasonData {
    teams: [{
        name: string,
        members: [{ username: string }],
    }];
}


const fetchTeamsFromIdl = async () => {
    /**
     * Retrieve season data from idl-uk.com.
     * Huge shout out to Moose (https://github.com/PlainOldMoose) for building
     * and providing the site!
     * 
     * TODO: This is an arbitrary example season. Fill in a Midas Mode season and/or
     *   add a season selector to the UI.
     */
    const url = "https://idl-uk.com/api/seasons/b8dff9d0-6cc1-40c2-9a85-91113979af79";
    const seasonData = await (await fetch(url)).json() as IDLSeasonData;

    const teams: Team[] = [];
    for (const teamData of seasonData.teams) {
        const team = new Team();
        team.name = teamData.name;
        team.players = teamData.members.map((p) => p.username) as typeof team.players;
        teams.push(team);
    }

    return teams;
}


interface StratzSeasonData {
    data: {
        league: {
            tables: {
                tableTeams: [
                    {
                        team: {
                            name: string,
                            members: [
                                {
                                    player: {
                                        names: [
                                            {
                                                name: string,
                                            }
                                        ]
                                    }
                                },
                            ],
                        },
                    },
                ],
            },
        },
    }
}


const fetchTeamsFromStratz = async () => {
    /**
     * Retrieve season data from Stratz's API.
     * 
     * TODO: This is an arbitrary example season. Fill in a Midas Mode season and/or
     *   add a season selector to the UI.
     */
    const graphQlQuery = `{
        league(id:18400) {
            tables {
                tableTeams {
                    team {
                        name
                        members {
                            player {
                                names(take:1) {
                                    name
                                }
                            }
                        }
                    }
                }
            }
        }
    }`;

    const url = "https://api.stratz.com/graphql";
    const response = await fetch(url, {
        method: "POST",
        body: graphQlQuery,
        headers: {
            "Content-Type": "application/graphql",
            "User-Agent": "STRATZ_API",
            // TODO: Set this up in production.
            "Authorization": "Bearer " + process.env.stratz_token,
        },
    });
    const seasonData = await (await response.json()) as StratzSeasonData;

    const teams: Team[] = [];
    for (const teamData of seasonData.data.league.tables.tableTeams) {
        const team = new Team();
        team.name = teamData.team.name;
        team.players = teamData.team.members.map(
            (p) => p.player.names[0]?.name || "(unknown)"
        ) as typeof team.players;
        
        teams.push(team);
    }

    return teams;
}


export const LoadingScreen = observer(() => {
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            // TODO: Get the idl-uk API call working and use that instead of Stratz.
            const teams = await fetchTeamsFromStratz();
            runInAction(() => {
                globalState.allTeams = teams;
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
