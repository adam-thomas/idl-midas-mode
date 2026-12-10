import { Team } from "../state/state";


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


export const fetchTeamsFromStratz = async () => {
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
