import React from "react";
import { useGlobalState } from "../state/state";


export default function App() {
    const { counter, increment } = useGlobalState()

    return (
        <div id="app">
            <h1>Hello world {counter}</h1>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
