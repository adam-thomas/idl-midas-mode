import React from "react";
import { observer } from "mobx-react-lite";
import { Link } from "@tanstack/react-router";

import { globalState, Team } from "../state/state";
import { runInAction } from "mobx";


const renderTeamColumn = (team: Team, columnIndex: number) => {
    return (
        <div key={columnIndex} className="column">
            <label key="name-label">Team name</label>
            <input key="name-input" type="text" value={team.name} onChange={
                (event) => runInAction(() => team.name = event.target.value)
            }></input>

            <label key="player-label">Players</label>
            {team.players.map((value, index) => {
                return (
                    <input key={"player-input-" + index} type="text" value={value} onChange={
                        (event) => runInAction(() => team.players[index] = event.target.value)
                    }></input>
                );
            })}
        </div>
    );
};


export const TeamCreationPage = observer(() => {
    return (
        <div id="page-team-creation">
            <h1>IDL Midas Mode</h1>
            <Link to="/about">About page</Link>
            
            <ul>
                {globalState.allTeams.map((t) => {
                    return (<li key={t.name}>{t.name}</li>);
                })}
            </ul>
            
            <div className="team-columns">
                {globalState.teams.map(renderTeamColumn)}
            </div>
        </div>
    );
});
