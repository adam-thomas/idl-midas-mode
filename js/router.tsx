import {
    Link,
    Outlet,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";

import App from "./app";
import About from "./about";


const rootRoute = createRootRoute({
    component: () => (    
      <>
        <div className="p-2 flex gap-2">
          <Link to="/" className="[&.active]:font-bold">
            Home
          </Link>{' '}
          <Link to="/about" className="[&.active]:font-bold">
            About
          </Link>
        </div>
        <hr />
        <Outlet />
      </>
    ),
})

const routeTree = rootRoute.addChildren([
    createRoute({
        getParentRoute: () => rootRoute,
        path: "/",
        component: App,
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
    protocolAllowlist: process.env.allow_unsafe_file_access ? ["file:"] : undefined,
    basepath: process.env.base_path!,
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}
