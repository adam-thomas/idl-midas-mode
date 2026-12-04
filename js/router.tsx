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
    protocolAllowlist: process.env.allow_unsafe_file_access ? ["file:"] : undefined,

    rewrite: {
        input: ({ url }) => {
            console.log("url:", url.toString());
            console.log("base_path:", process.env.base_path);
            const edited_url = url.toString().replace("http://localhost", "file://").replace(process.env.base_path!, url.origin)
            console.log("edited url:", edited_url);
            return edited_url + "/";
        },
        output: ({ url }) => {
            console.log(url.toString());
            console.log(url.origin);
            const without_origin = url.toString().replace(url.origin, process.env.base_path!).replace("http://localhost", "file://");
            console.log("output:", without_origin);
            return without_origin;
        },
    },
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}
