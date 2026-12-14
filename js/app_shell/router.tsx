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
        return (<LoadingScreen />);
    }

    return (<Outlet />);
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
