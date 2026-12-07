import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { Link } from "@tanstack/react-router";

import { globalState } from "../state/state";


export const About = observer(() => {
    const [teamIndex, setTeamIndex] = useState<number>(0);

    return (
        <div className="about">
            <h1>Hello world {globalState.teams[teamIndex].name}</h1>
            <button onClick={() => setTeamIndex((teamIndex + 1) % 2)}>Show other team</button>
            <Link to="/">Back</Link>
        </div>
    );
});
