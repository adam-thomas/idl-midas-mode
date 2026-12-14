import { observer } from "mobx-react-lite";
import {
    Link,
    Outlet,
    createHashHistory,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";

import { globalState } from "../state/state";
import { TeamCreationPage } from "../pages/TeamCreation";
import { About } from "../pages/About";
import { LoadingScreen } from "./loading";


const BaseApp = observer(() => {
    if (!globalState.isLoaded) {
        return <LoadingScreen />;
    }

    return (
        <>
            <div key="big-text" className="background-big-text"> 
                <div key="upper" className="upper" />
                <div key="lower" className="lower" />
            </div>

            <div key="background" className="background-colour">
                <div key="top" className="top panel" />
                <div key="left" className="left panel" />
                <div key="right" className="right panel" />
            </div>

            <div key="big-text-translucent" className="translucent background-big-text"> 
                <div key="upper" className="upper" />
                <div key="lower" className="lower" />
            </div>

            <Outlet />
        </>
    );
});


const rootRoute = createRootRoute({
    component: () => (<BaseApp />),
})

const routeTree = rootRoute.addChildren([
    createRoute({
        getParentRoute: () => rootRoute,
        path: "/",
        component: TeamCreationPage,
    }),
    createRoute({
        getParentRoute: () => rootRoute,
        path: "/about",
        component: About,
    }),
])

export const router = createRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
    history: createHashHistory(),
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}
