import React from "react";


interface Props {
    title: string;
    quote: string;
}

export const Header = ({ title, quote }: Props) => {
    return (
        <header>
            <h1>{title}</h1>
            <p className="quote">{quote}</p>
        </header>
    );
};
