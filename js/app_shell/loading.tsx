import React, { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { runInAction } from "mobx";

import { globalState } from "../state/state";
import { fetchTeamsFromIdl } from "../dota_apis/idl";



export const LoadingScreen = observer(() => {
    useEffect(() => {
        const fetchData = async () => {
            const teams = await fetchTeamsFromIdl();
            runInAction(() => {
                globalState.allTeams = teams;
                globalState.isLoaded = true;
            });
        };

        fetchData();
    }, []);

    return (
        <div id="page-loading">
            Loading...
        </div>
    );
});
