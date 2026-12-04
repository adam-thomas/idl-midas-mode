import React from "react";
import { useGlobalState } from "../state/state";


export default function About() {
    const { counter, increment } = useGlobalState()

    return (
        <div id="app">
            <h1>About {counter}</h1>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
