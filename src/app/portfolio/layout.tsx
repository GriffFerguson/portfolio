import PortfolioItem from "@/components/Portfolio/PortfolioItem";
import PortfolioSection from "@/components/Portfolio/PortfolioSection";
import "@/styles/portfolio.scss";
const items: PortfolioItem[] = require("../portfolio.json");

export default async function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <nav id="portfolio-grid">
                <PortfolioSection title="">
                    {items.map(item => {
                        return (
                            <PortfolioItem key={item.slug} link={`/portfolio/${item.slug}`} title={item.showName} img={item.images[0]}>
                                {(item.role || item.location) && <p>
                                    {item.role && <span>{item.role}</span>}
                                    {(item.role && item.location) && <br/>}
                                    {item.location && <span>{item.location}</span>}
                                </p>}
                                {item.description && <p>{item.description}</p>}
                                <p>{item.dates.start} - {item.dates.end}</p>
                            </PortfolioItem>
                        )
                    })}
                    <></>
                </PortfolioSection>
            </nav>
            {children}
        </>
    )
}