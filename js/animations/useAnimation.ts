import { useState } from "react";


interface IAnimationStage {
    ms: number;
    delay?: boolean;
    className?: string;
}

export type IAnimationTimings = Array<IAnimationStage>;


const sleep = (ms: number) => {
    return new Promise(resolve => setTimeout(resolve, ms));
}


export const useAnimation = (stages: IAnimationTimings, startImmediately = false) => {
    const [animState, setAnimState] = useState({
        active: startImmediately,
        className: "",
    })

    const play = async () => {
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

        setAnimState({ active: false, className: "" });
    }

    return {
        ...animState,
        play,
    }
}
