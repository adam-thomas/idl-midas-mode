import React from "react";


interface Props {
    side: "left" | "right";
    children: React.ReactNode;
}

export const HalfColumn = ({ side, children }: Props) => {
    return (
        <section className={"half-size " + side + " column"}>
            <div className="contents">
                {children}
            </div>
        </section>
    );
};
