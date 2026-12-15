import React from "react";

import { BasePage, PageLayoutType } from "./_BasePage";
import { PageBody } from "./page_sections/PageBody";
import { BackgroundPanel } from "./page_sections/BackgroundPanel";


interface Props {
    id: string,
    headerContent: React.ReactNode;
    bodyContent: React.ReactNode;
}

export const OneColumnPage = ({ id, headerContent, bodyContent }: Props) => {
    return (
        <BasePage
            id={id}
            layoutType={PageLayoutType.BODY}
            headerContent={headerContent}
            pageSectionBackgroundPanels={[
                (<BackgroundPanel key="body" placement="body" />),
            ]}
            pageSections={[
                (<PageBody>{bodyContent}</PageBody>),
            ]}
        ></BasePage>
    );
};
