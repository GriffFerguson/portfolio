import Link from "next/link";

export default function PortfolioItemDisplayLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div id="content-container">
            <Link className="back-button" href="/portfolio">&#x2190; Go back</Link>
            {children}
            {/* <main>
                
            </main> */}
        </div>
    )
}