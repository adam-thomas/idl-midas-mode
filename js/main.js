import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

import App from "./app.js";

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
    // TODO: when using TypeScript, add non-null (!) assertion operator
    // const root = createRoot(target!);
    const root = createRoot(target);
    root.render(
        <StrictMode>
            <App />
        </StrictMode>,
    );
}

initialise();
