"use client";
import { useState } from "react";

export default function PortfolioContentDisplay() {
    const [opacity, setOpacity] = useState(1);

    return (
        <div id="content" style={{
            opacity: opacity,
            display: (opacity > 0.05 ? "block" : "none")
        }}>
            <header className="portfolio-home">
                <h1>My Portfolio</h1>
                <p>
                    I've worked on quite a few things, and the list keeps growing. This portfolio is a collection of my accomplishments, from shows I've worked on, to side-projects, and more!
                    <br/>
                    Scroll down or click the arrow to take a look at some of my projects.
                </p>
                <p onClick={() => {
                    setOpacity(0);
                }}>
                    ⬇
                </p>
            </header>
        </div>
    )
}