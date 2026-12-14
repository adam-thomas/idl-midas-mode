import React from "react";
import { observer } from "mobx-react-lite";
import { Link } from "@tanstack/react-router";

import { globalState, Team } from "../state/state";
import { runInAction } from "mobx";
import { getRandomQuote } from "../state/thematics";
import { useAnimation } from "../animations/useAnimation";
import { Page, PageLayoutType } from "../layout/Page";
import { Header } from "../layout/Header";
import { HalfColumn } from "../layout/HalfColumn";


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
    );
});


export const TeamCreationPage = () => {
    return (
        <Page id="page-team-creation" layoutType={PageLayoutType.TWO_COLUMNS}>
            <Header>
                <h1>IDL Midas Mode</h1>
                <p>{getRandomQuote()}</p>
                <Link to="/about">About page</Link>
            </Header>
            
            <HalfColumn key="left" side="left">
                <TeamColumn team={globalState.teams[0]} />
            </HalfColumn>
            
            <HalfColumn key="right" side="right">
                <TeamColumn team={globalState.teams[1]} />
            </HalfColumn>
        </Page>
    );
};
