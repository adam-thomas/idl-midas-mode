import React from "react";
import { runInAction } from "mobx";
import { observer } from "mobx-react-lite";

import { globalState } from "../state/state";


export const About = observer(() => {
    return (
        <div id="app">
            <h1>Hello world {globalState.counter}</h1>
            <button onClick={() => runInAction(() => globalState.counter += 1)}>Increment</button>
        </div>
    );
});
