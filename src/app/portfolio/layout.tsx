import PortfolioItem from "@/components/Portfolio/PortfolioItem";
import PortfolioSection from "@/components/Portfolio/PortfolioSection";
import "@/styles/portfolio.scss";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <nav id="portfolio-grid">
                <PortfolioSection title="Entertainment">
                    <PortfolioItem link="/portfolio/tlm-shs-playhouse" title={"\"The Little Mermaid\""} img="/projects/tlm_thumb.jpg">
                        <p>
                            Stratford Playhouse
                            <br/>
                            Assistant Lighting Designer, Master Electrician
                        </p>
                    </PortfolioItem>

                    {(Array.from(new Array(20))).map((val, i) => {
                        console.log(i)
                        return (<PortfolioItem key={i} link="/portfolio/tlm-shs-playhouse" title={"\"The Little Mermaid\""} img="/projects/tlm_thumb.jpg">
                        <p>
                            Stratford Playhouse
                            <br/>
                            Assistant Lighting Designer, Master Electrician
                        </p>
                    </PortfolioItem>)
                    })}
                    
                </PortfolioSection>
            </nav>
            {children}
        </>
    )
}