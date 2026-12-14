import React from "react";
import { Header } from "./page_sections/Header";
import { BackgroundPanel } from "./page_sections/BackgroundPanel";


export enum PageLayoutType {
    BODY = "page-body",
    TWO_COLUMNS = "two-columns",
    THREE_COLUMNS = "three-columns",
}

interface Props {
    id: string,
    layoutType: PageLayoutType,
    headerContent: React.ReactNode;
    pageSectionBackgroundPanels: React.ReactNode[];
    pageSections: React.ReactNode[];
}

export const BasePage = ({ id, layoutType, pageSectionBackgroundPanels, headerContent, pageSections }: Props) => {
    return (
        <div className={layoutType + " page-wrapper"}>
            <div key="big-text" className="background-big-text"> 
                <div key="upper" className="upper" />
                <div key="lower" className="lower" />
            </div>

            <div key="background" className="background-colour">
                <BackgroundPanel placement="top" />
                {pageSectionBackgroundPanels}
            </div>

            <div key="big-text-translucent" className="translucent background-big-text"> 
                <div key="upper" className="upper" />
                <div key="lower" className="lower" />
            </div>

            <div id={id} className={layoutType + " page"}>
                <Header>{headerContent}</Header>
                {pageSections}
            </div>
        </>
    );
};
