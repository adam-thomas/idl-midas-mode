import React from "react";


interface Props {
    placement: "left" | "right" | "top" | "middle" | "body";
}

export const BackgroundPanel = ({ placement }: Props) => {
    return (
        <div className={placement + " panel"} />
    );
};
