import {
    Link,
    Outlet,
    createHashHistory,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";

import { TeamCreationPage } from "./pages/team_creation";
import { About } from "./pages/about";


const rootRoute = createRootRoute({
    component: () => (<Outlet />),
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
