import React from "react";

export enum PageLayoutType {
    BODY = "page-body",
    TWO_COLUMNS = "two-columns",
    THREE_COLUMNS = "three-columns",
}


interface Props {
    id: string,
    layoutType: PageLayoutType,
    children: React.ReactNode;
}

export const Page = ({ id, layoutType, children }: Props) => {
    return (
        <div id={id} className={layoutType + " page"}>
            {children}
        </div>
    );
};
