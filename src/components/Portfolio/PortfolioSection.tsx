import { ReactNode } from "react";

export default function PortfolioSection({title, children}: {title: string, children: ReactNode}) {
    return (
        <section>
            <h2>{title}</h2>
            <div id="item-grid">
                {children}
            </div>
        </section>
    )
}