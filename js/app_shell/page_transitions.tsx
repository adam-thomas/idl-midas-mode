import { Navigate, useNavigate } from "@tanstack/react-router"
import { createContext, useContext } from "react";
import { playAnimationFunc } from "../animations/useAnimation";


export interface IPageTransitionContext {
    navigating: boolean;
    startNavigating: playAnimationFunc;
}

export const PageTransitionContext = createContext<null | IPageTransitionContext>(null);


export const usePageTransition = () => {
    /**
     * Return a navigation function that plays a page transition animation first.
     * Relies on PageTransitionContext, which exposes some animation controls and
     * state from the currently-active page.
     */
    const navigate = useNavigate();
    const context = useContext(PageTransitionContext);

    return async (to: string) => {
        if (!context) {
            return await navigate({ to });
        }

        if (context.navigating) {
            return;
        }

        return await context.startNavigating(() => {
            return navigate({ to });
        })
    }
}


interface LinkProps {
    to: string;
    className?: string;
    children: React.ReactNode;
}

export const Link = ({ to, className, children }: LinkProps) => {
    const navigate = usePageTransition();

    return (
        <a href="#" className={className} onClick={(event) => {
            event.preventDefault();
            navigate(to);
        }}>
            {children}
        </a>
    );
}
