import React from "react";


interface Props {
    side: "left" | "right";
    children: React.ReactNode;
}

export const SmallEdgeColumn = ({ side, children }: Props) => {
    return (
        <section className={"small-size " + side + " column"}>
            <div className="contents">
                {children}
            </div>
        </section>
    );
};
