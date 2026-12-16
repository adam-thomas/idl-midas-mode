import React, { useState } from "react";
import { observer } from "mobx-react-lite";

import { Link } from "../app_shell/page_transitions";
import { OneColumnPage } from "../layout";
import { globalState } from "../state/state";
import { getRandomQuote } from "../state/thematics";


export const About = observer(() => {
    const [teamIndex, setTeamIndex] = useState<number>(0);

    return (
        <OneColumnPage
            id="page-about"
            headerContent={
                <>
                    <h1>IDL Midas Mode</h1>
                    <p>{getRandomQuote()}</p>
                    <Link to="/" className="button">Back</Link>
                </>
            }
            bodyContent={
                <>
                    <h1>Hello world {globalState.teams[teamIndex].name}</h1>
                    <button onClick={() => setTeamIndex((teamIndex + 1) % 2)}>Show other team</button>
                </>
            }
        />
    );
});
