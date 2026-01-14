"use client";
import { useState } from "react"

export default function PortfolioImage({path, showName}: {path: string, showName: string}) {
    const [enlarge, setEnlarge] = useState(false);
    const altText = `Picture showcasing designs from the show "${showName}"`;

    return <>
        <div className="portfolio-image">
            <img 
                src={path}
                alt={altText}
                onClick={() => {
                    setEnlarge(true);
                }}
            />
        </div>
        {enlarge && <div id="image-viewer"
            onClick={e => {
                if ((e.target as HTMLElement).id == "image-viewer" || (e.target as HTMLElement).id == "image-viewer-close") {
                    setEnlarge(false);
                }
            }}
        >
            <div className="image-wrapper">
                <img src={path} alt={altText} />
                <p id="image-viewer-close" title="Close">X</p>
            </div>
        </div>}
    </>
}