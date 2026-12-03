import {
    Link,
    Outlet,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";
import App from "./app";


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
        component: App,
    }),
])

export const router = createRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,

    rewrite: {
        input: ({ url: string }) => {
            return url.replace(process.env.base_path, "");
        },
        output: ({ url }) => {
            return process.env.base_path + url;
        },
    },
})

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}
