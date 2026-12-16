import React from "react";


interface Props {
    children: React.ReactNode;
}

export const MiddleColumn = ({ children }: Props) => {
    return (
        <section className="middle column">
            <div className="contents">
                {children}
            </div>
        </section>
    );
};
