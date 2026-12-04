import {
    Link,
    Outlet,
    createHashHistory,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";

import App from "./pages/app";
import About from "./pages/about";


const rootRoute = createRootRoute({
    component: () => (    
      <>
        <div className="p-2 flex gap-2">
          <Link to="/" className="[&.active]:font-bold">
            Home2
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
    basepath: process.env.base_path!,
    history: createHashHistory(),
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}
