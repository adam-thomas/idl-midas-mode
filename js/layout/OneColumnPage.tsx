import React from "react";

import { BasePage, PageLayoutType } from "./_BasePage";
import { PageBody } from "./page_sections/PageBody";
import { BackgroundPanel } from "./page_sections/BackgroundPanel";


interface Props {
    id: string,
    title: string;
    headerQuote: string;
    bodyContent: React.ReactNode;
}

export const OneColumnPage = ({ id, title, headerQuote, bodyContent }: Props) => {
    return (
        <BasePage
            id={id}
            layoutType={PageLayoutType.BODY}
            title={title}
            headerQuote={headerQuote}
            pageSectionBackgroundPanels={[
                (<BackgroundPanel key="body" placement="body" />),
            ]}
            pageSections={[
                (<PageBody>{bodyContent}</PageBody>),
            ]}
        ></BasePage>
    );
};
