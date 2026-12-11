import { Team } from "../state/state";


interface IDLSeasonData {
    teams: [{
        name: string,
        members: [{ username: string }],
    }];
}


export const fetchTeamsFromIdl = async () => {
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

    const teams: Record<string, Team> = {};

    for (const teamData of seasonData.teams) {
        const team = new Team();
        team.name = teamData.name;
        team.players = teamData.members.map((p) => p.username) as typeof team.players;
        
        teams[team.name] = team;
    }

    return teams;
}
