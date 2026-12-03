import {
    Outlet,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";
import App from "./app";


const rootRoute = createRootRoute({
    component: () => (<Outlet />),
})

const routeTree = rootRoute.addChildren([
    createRoute({
        getParentRoute: () => rootRoute,
        path: "/",
        component: App,
    }),
])

export const router = createRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
})

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}
