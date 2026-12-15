import { useEffect, useRef, useState } from "react";


const sleep = (ms: number) => {
    return new Promise(resolve => setTimeout(resolve, ms));
}


interface IAnimationStage {
    ms: number;
    delay?: boolean;
    className?: string;
}

export type IAnimationTimings = Array<IAnimationStage>;


interface IUseAnimationOptions {
    startImmediately?: boolean;
    cssVariables?: Record<string, (...args: any[]) => string>;
}

export type playAnimationFunc = (callback?: () => void) => Promise<void>;
interface IUseAnimationReturnData {
    active: boolean;
    className: string;
    play: playAnimationFunc;
    getCssVars: (...args: any[]) => React.CSSProperties;
}

export const useAnimation = (
    stages: IAnimationTimings,
    { startImmediately, cssVariables }: IUseAnimationOptions = {}
): IUseAnimationReturnData => {
    /**
     * Set up an animation that can be played using a callback.
     * 
     * The animation itself is implemented by applying CSS classes to the object in
     * sequence. It accepts the following:
     * 
     *   stages - a list of IAnimationStage objects. Stages are executed in strict
     *       order, and each one lasts a number of milliseconds equal to its `ms`
     *       value. Pass `delay: true` to have the stage do nothing, or a CSS
     *       `className` to apply that class name for the duration of the stage.
     *   startImmediately - set this to true to play your animation when the
     *       component is first rendered.
     *   cssVariables - an object of strings (CSS variable names, prefixed with
     *       `--`) mapped to functions. The functions take an arbitrary argument
     *       list and return string values that are applied to the given CSS
     *       variables. This is useful when the same animation is played across
     *       multiple components with minor variations (such as delays). Each
     *       of the functions should accept the same arguments.
     * 
     * The hook returns a stateful IUseAnimationReturnData object:
     * 
     *   active - true if the animation is running, false otherwise.
     *   className - pass this to the animated element's `className` attribute.
     *       It's expected to match up to CSS classes that implement the animation,
     *       and will change to match each stage in turn, causing a re-render of
     *       the component using this hook.
     *   play - a function that can be called to play the animation from scratch.
     *       Optionally, pass it a callback, which will be called once the animation
     *       finishes.
     *   getCssVars - a function that takes arbitrary arguments that will be used
     *       to determine CSS variables for an object. Only useful if `cssVariables`
     *       was set; if so, call this with the arguments used in those functions
     *       and pass the result to the component's `style` attribute.
     * 
     * Once the animation is finished, and during any delay stages, the className
     * is cleared. This ensures that separate invocations of the animation will
     * restart from scratch correctly.
     * 
     * Calling play() while an animation is already ongoing will do nothing.
     * 
     * 
     * Examples:
     * 
     *   // Run a 1-second fade-in when the object first renders.
     *   const anim = useAnimation(
     *       [{ ms: 1000, className: "anim-fade-in" }],
     *       { startImmediately: true },
     *   )
     * 
     *   <p className={anim.className}>fade in text</p>
     * 
     * 
     *   // Flash an error colour when something goes wrong.
     *   // Vary the colour depending on the user's theme settings.
     *   const anim = useAnimation(
     *       [
     *           { ms: 300, className: "error-background" }
     *           { ms: 300, delay: true }
     *           { ms: 300, className: "error-background" }
     *       ],
     *       {
     *           { cssVariables: {
     *               "--error-bg-colour": (theme: CustomTheme) => theme.errorBackground,
     *           }}
     *       },
     *   )
     * 
     *   <input className={anim.className} styles={anim.getCssVars(theme)} onFocusOut={
     *       (event) => {
     *           if (!isValidInput(event.target.value)) {
     *               anim.play();
     *           }
     *       }
     *   }/>
     * 
     */
    const startingClass = (startImmediately && stages[0])
        ? (stages[0].className || "")
        : "";

    const [animState, setAnimState] = useState({
        active: !!startImmediately,
        className: startingClass,
    })

    // Use an internal ref to track whether an animation is already underway.
    // The `active` state variable is available for callers to differentiate
    // component display or behaviour, but it doesn't update immediately when
    // play() is called, so it isn't reliable as a measure of whether an
    // animation has been invoked twice.
    const isPlaying = useRef(false);

    useEffect(() => {
        if (startImmediately) {
            play();
        }
    }, [])

    const play = async (callback?: () => void) => {
        /**
         * Asynchronously run each stage in order. For each one, use setAnimState
         * to trigger the CSS class application, then wait for the given duration.
         * Setting the animState variables will cause a re-render of the dependent
         * components.
         * 
         * When the animation is finished, if a callback was supplied, call it.
         * This supports using transitions to exit pages.
         */
        if (isPlaying.current) {
            return;
        }
        isPlaying.current = true;

        for (const stage of stages) {
            if (stage.ms <= 0) {
                continue;
            }

            if (stage.delay) {
                setAnimState({ active: true, className: "" });
            } else {
                setAnimState({ active: true, className: stage.className || "" });
            }

            await sleep(stage.ms);
        }

        isPlaying.current = false;
        setAnimState({ active: false, className: "" });

        if (callback) {
            return callback();
        }
    }

    const getCssVars = (...args: any[]): React.CSSProperties => {
        /**
         * Construct a React.CSSProperties object that we can pass to a component's
         * `style` attribute.
         * 
         * CSS variables are not normally allowed in React.CSSProperties, which
         * has a specified list of existing CSS properties, so we have to use
         * typecasting to convince it to let us do what we need.
         */
        const styles = {} as Record<string, string>;
        for (const [varName, func] of Object.entries(cssVariables || {})) {
            styles[varName] = func(args);
        }

        return styles as React.CSSProperties;
    }

    return {
        ...animState,
        play,
        getCssVars,
    }
}
