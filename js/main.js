import React from "react";
import ReactDOM from "react-dom";

import App from "./app";

import "../css/main.css";


function initialise() {
    // Grab the element we're injecting into.
    const target = document.getElementById("app");

    // If this element can't be found, we're not on the right page - for example,
    // we might be on the login page - so skip the rest of the initialisation.
    if (!target) {
        return;
    }
    
    // Create the React UI.
    ReactDOM.render(<App />, target);
}

initialise();
