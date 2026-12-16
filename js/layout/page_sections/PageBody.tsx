import React from "react";


interface Props {
    children: React.ReactNode;
}

export const PageBody = ({ children }: Props) => {
    return (
        <section className="body">
            <div className="contents">
                {children}
            </div>
        </section>
    );
};
