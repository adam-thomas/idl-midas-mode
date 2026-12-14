import React from "react";


interface Props {
    children: React.ReactNode;
}

export const MiddleColumn = ({ children }: Props) => {
    return (
        <section className="section-middle-column">
            {children}
        </section>
    );
};
