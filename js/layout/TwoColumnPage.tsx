import React from "react";
import { BasePage, PageLayoutType } from "./_BasePage";
import { HalfColumn } from "./page_sections/HalfColumn";
import { BackgroundPanel } from "./page_sections/BackgroundPanel";


interface Props {
    id: string,
    title: string;
    headerQuote: string;
    leftColumnContent: React.ReactNode;
    rightColumnContent: React.ReactNode;
}

export const TwoColumnPage = ({ id, title, headerQuote, leftColumnContent, rightColumnContent }: Props) => {
    return (
        <BasePage
            id={id}
            layoutType={PageLayoutType.TWO_COLUMNS}
            title={title}
            headerQuote={headerQuote}
            pageSectionBackgroundPanels={[
                (<BackgroundPanel key="left" placement="left" />),
                (<BackgroundPanel key="right" placement="right" />),
            ]}
            pageSections={[
                (<HalfColumn key="left" side="left">{leftColumnContent}</HalfColumn>),
                (<HalfColumn key="right" side="right">{rightColumnContent}</HalfColumn>),
            ]}
        ></BasePage>
    );
};
