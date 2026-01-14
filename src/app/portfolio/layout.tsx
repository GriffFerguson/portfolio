import PortfolioItem from "@/components/Portfolio/PortfolioItem";
import PortfolioSection from "@/components/Portfolio/PortfolioSection";
import "@/styles/portfolio.scss";
import { Fragment } from "react";
const items: PortfolioItem[] = require("../portfolio.json");

export default async function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <nav id="portfolio-grid">
                <PortfolioSection title="Musicals">
                    {items.map((item, i) => {
                        if (item.type != "musical") return <Fragment key={i}></Fragment>;
                        return renderItem(item);
                    })}
                    <></>
                </PortfolioSection>
                <PortfolioSection title="Plays">
                    {items.map((item, i) => {
                        if (item.type != "play") return <Fragment key={i}></Fragment>;
                        return renderItem(item);
                    })}
                    <></>
                </PortfolioSection>
            </nav>
            {children}
        </>
    )
}

function renderItem(item: PortfolioItem) {
    return (
        <PortfolioItem key={item.slug} link={`/portfolio/${item.slug}`} title={item.showName} img={item.images[0]}>
            {(item.role || item.location) && <p>
                {item.role && <span>{item.role}</span>}
                {(item.role && item.location) && <br/>}
                {item.location && <span>{item.location}</span>}
            </p>}
            <p>{item.dates.start} - {item.dates.end}</p>
            {item.description && <p>{item.description}</p>}
        </PortfolioItem>
    )
}