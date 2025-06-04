"use client";

import { useEffect, useState } from "react";

export default function SpotlightBeam({beamColor}: {beamColor: string}) {
    let [width, setWidth] = useState(0)
    let [height, setHeight] = useState(0)

    useEffect(() => {
        setWidth(window.innerWidth * .91);      // equivalent to 91vw
        setHeight(window.innerHeight * 1.045);  // equivalent to 104.5vh

        window.addEventListener("resize", () => {
            setWidth(window.innerWidth * .91);
            setHeight(window.innerHeight * 1.045);
        })
    })
    
    return (
        <svg id="beam" width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="beam-color" x1="0%" y1="0%" x2="100%" y2="0%" >
                    <stop offset="0%" stopColor="rgb(0,0,0)" />
                    <stop offset="15%" stopColor={beamColor} />
                    <stop offset="85%" stopColor={beamColor} />
                    <stop offset="100%" stopColor="rgb(0,0,0)" />
                </linearGradient>
                <linearGradient id="beam-intensity" x1="0%" y1="0%" x2="0%" y2="100%" >
                    <stop offset="0%" stopColor={beamColor} stopOpacity={0.95} />
                    <stop offset="98%" stopColor={beamColor} stopOpacity={0} />
                    <stop offset="100%" stopColor="rgb(0,0,0)" stopOpacity={0} />
                </linearGradient>
                <mask id="beam-intensity-mask" type="alpha">
                    <rect x={0} y={0} width={width} height={height} fill="url(#beam-intensity)"/>
                </mask>
            </defs>
            <g>
                <path d={`
                    M${width / 2} 0 
                    L${width} ${height}
                    L0 ${height}
                    Z
                `} fill="url(#beam-color)" mask="url(#beam-intensity-mask)"/>
            </g>
        </svg>
    )
}