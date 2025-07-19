import PortfolioItem from "@/components/Portfolio/PortfolioItem";
import PortfolioSection from "@/components/Portfolio/PortfolioSection";
import "@/styles/portfolio.scss";
import { getPayload } from "payload";
import config from "@payload-config";
import { Media } from "@/payload-types";

export default async function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const payload = await getPayload({config});
    const items = await payload.find({
        collection: "portfolio-items",
        where: {
            category: {
                equals: "entertainment"
            }
        },
        pagination: false
    });

    return (
        <>
            <nav id="portfolio-grid">
                <PortfolioSection title="Entertainment">
                    {items.docs.map(item => {
                        let images = item.images as {
                            media: Media
                            id?: string
                        }[]
                        console.log(item.slug)

                        return (
                            <PortfolioItem key={item.slug} link={`/portfolio/${item.slug}`} title={item.title} img={images[0].media.url!}>
                                {(item.role || item.location) && <p>
                                    {item.role && <span>{item.role}</span>}
                                    {(item.role && item.location) && <br/>}
                                    {item.location && <span>{item.location}</span>}
                                </p>}
                                {item.description && <p>{item.description}</p>}
                            </PortfolioItem>
                        )
                    })}
                </PortfolioSection>
            </nav>
            {children}
        </>
    )
}