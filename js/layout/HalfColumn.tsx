import React from "react";


interface Props {
    side: "left" | "right";
    children: React.ReactNode;
}

export const HalfColumn = ({ side, children }: Props) => {
    return (
        <section className={"half-size " + side + " section-column"}>
            {children}
        </section>
    );
};
