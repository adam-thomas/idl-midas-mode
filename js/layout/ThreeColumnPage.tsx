import React from "react";
import { BasePage, PageLayoutType } from "./_BasePage";
import { SmallEdgeColumn } from "./page_sections/SmallEdgeColumn";
import { MiddleColumn } from "./page_sections/MiddleColumn";
import { BackgroundPanel } from "./page_sections/BackgroundPanel";


interface Props {
    id: string,
    title: string;
    headerQuote: string;
    leftColumnContent: React.ReactNode;
    middleColumnContent: React.ReactNode;
    rightColumnContent: React.ReactNode;
}

export const ThreeColumnPage = ({
    id,
    title,
    headerQuote,
    leftColumnContent,
    middleColumnContent,
    rightColumnContent,
}: Props) => {
    return (
        <BasePage
            id={id}
            layoutType={PageLayoutType.THREE_COLUMNS}
            title={title}
            headerQuote={headerQuote}
            pageSectionBackgroundPanels={[
                (<BackgroundPanel key="left" placement="left" />),
                (<BackgroundPanel key="middle" placement="middle" />),
                (<BackgroundPanel key="right" placement="right" />),
            ]}
            pageSections={[
                (<SmallEdgeColumn key="left" side="left">{leftColumnContent}</SmallEdgeColumn>),
                (<MiddleColumn>{middleColumnContent}</MiddleColumn>),
                (<SmallEdgeColumn key="right" side="right">{rightColumnContent}</SmallEdgeColumn>),
            ]}
        ></BasePage>
    );
};
