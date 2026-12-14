import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { Link } from "@tanstack/react-router";

import { globalState } from "../state/state";
import { getRandomQuote } from "../state/thematics";
import { Page, PageLayoutType } from "../layout/Page";
import { Header } from "../layout/Header";
import { PageBody } from "../layout/PageBody";


export const About = observer(() => {
    const [teamIndex, setTeamIndex] = useState<number>(0);

    return (
        <Page id="page-about" layoutType={PageLayoutType.BODY}>
            <Header>
                <h1>IDL Midas Mode</h1>
                <p>{getRandomQuote()}</p>
                <Link to="/">Back</Link>
            </Header>

            <PageBody>
                <h1>Hello world {globalState.teams[teamIndex].name}</h1>
                <button onClick={() => setTeamIndex((teamIndex + 1) % 2)}>Show other team</button>
            </PageBody>
        </Page>
    );
});
