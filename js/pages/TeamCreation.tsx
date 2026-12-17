import React from "react";
import { runInAction } from "mobx";
import { observer } from "mobx-react-lite";

import { useAnimation } from "../animations/useAnimation";
import { Link } from "../app_shell/page_transitions";
import { TwoColumnPage } from "../layout";
import { globalState, Team } from "../state/state";
import { getRandomQuote } from "../state/thematics";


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
        <>
            <div key="team" className="row">
                <label>Team</label>
                <select value={team.name} onChange={
                    (event) => onSelectTeam(event.target.value)
                }>
                    <option key="empty" value="">Select a team</option>
                    {Object.keys(globalState.allTeams).map((teamName) => (
                        <option key={teamName} value={teamName}>{teamName}</option>
                    ))}
                </select>
            </div>

            <div key="coin" className="row">
                <label>Current PasteCoin</label>
                <input value={team.coins} type="number" onChange={
                    (event) => runInAction(() => team.coins = parseInt(event.target.value))
                }></input>
            </div>

            <div key="players" className="row">
                <label>Players</label>
                <div className="player-inputs">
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
        </>
    );
});


export const TeamCreationPage = () => {
    return (
        <TwoColumnPage
            id="page-team-creation"
            headerContent={
                <>
                    <h1>IDL Midas Mode</h1>
                    <p>{getRandomQuote()}</p>
                    <Link to="/about" className="button">About page</Link>
                </>
            }
            leftColumnContent={
                <TeamColumn team={globalState.teams[0]} />
            }
            rightColumnContent={
                <TeamColumn team={globalState.teams[1]} />
            }
        />
    );
};
