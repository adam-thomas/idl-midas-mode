import React from "react";
import { observer } from "mobx-react-lite";
import { Link } from "@tanstack/react-router";

import { globalState, Team } from "../state/state";
import { runInAction } from "mobx";
import { getRandomQuote } from "../state/thematics";
import { useAnimation } from "../animations/useAnimation";


interface ITeamColumnProps {
    team: Team;
}

const TeamColumn = observer(({ team }: ITeamColumnProps) => {
    const anim = useAnimation(
        [{ms: 1500, className: "anim-flash-border"}],
        {
            cssVariables: {
                "--flash-border-delay": (index: number) => `${index * 40}ms`,
            }
        }
    )

    const onSelectTeam = (teamName: string) => {
        anim.play();
        runInAction(() => {
            team.name = teamName;
            team.players = globalState.allTeams[teamName].players;
        })
    }

    return (
        <div className="column">
            <div className="column-contents">
                <label key="name-label">Team</label>
                <select key="name-input" value={team.name} onChange={
                    (event) => onSelectTeam(event.target.value)
                }>
                    <option key="empty" value="">Select a team</option>
                    {Object.keys(globalState.allTeams).map((teamName) => (
                        <option key={teamName} value={teamName}>{teamName}</option>
                    ))}
                </select>

                <label key="coin-label">Current PasteCoin (<code>$PASTE</code>)</label>
                <input key="coin-input" value={team.coins} type="number" onChange={
                    (event) => runInAction(() => team.coins = parseInt(event.target.value))
                }></input>

                <label key="player-label">Players</label>
                {team.players.map((value, index) => {
                    return (
                        <input
                            key={"player-input-" + index}
                            className={anim.className}
                            style={anim.getCssVars(index)}
                            type="text"
                            value={value}
                            onChange={(event) => runInAction(() => team.players[index] = event.target.value)}
                        />
                    );
                })}
            </div>
        </div>
    );
});


export const TeamCreationPage = () => {
    return (
        <div id="page-team-creation">
            <div key="big-text" className="background-big-text"> 
                <div key="upper" className="upper" />
                <div key="lower" className="lower" />
            </div>

            <div key="background" className="background-colour">
                <div key="top" className="top panel" />
                <div key="left" className="left panel" />
                <div key="right" className="right panel" />
            </div>

            <div key="big-text-translucent" className="translucent background-big-text"> 
                <div key="upper" className="upper" />
                <div key="lower" className="lower" />
            </div>

            <div key="content" className="content">
                <div key="top" className="top-section">
                    <h1>IDL Midas Mode</h1>
                    <p>{getRandomQuote()}</p>
                    <Link to="/about">About page</Link>
                </div>
                
                <div key="columns" className="team-columns">
                    <TeamColumn key="left" team={globalState.teams[0]} />
                    <TeamColumn key="right" team={globalState.teams[1]} />
                </div>
            </div>
        </div>
    );
};
