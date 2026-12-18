import React from "react";


interface Props {
    layout: "row" | "column";
    className?: string;
    children: React.ReactNode;
}

export const ContentPanel = ({ layout, className, children }: Props) => {
    return (
        <div className={`${className} ${layout} panel`}>
            {children}
        </div>
    );
};
