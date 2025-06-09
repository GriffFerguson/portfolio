import React from "react";
import "@/styles/Spotlight.scss";
import SpotlightBeam from "./Beam";

export default function Spotlight({children}: {children: React.ReactNode}) {
    const beamColor = "rgb(175, 139, 100)"
    // const beamColor = "rgb(252, 194, 134)"
    let colorVariableStyle = {"--light-color": beamColor} as React.CSSProperties;

    return (
        <div id="spotlight-container" style={colorVariableStyle} >
            <div id="ground-area">
                <div id="main-shadow" aria-hidden="true">
                    {children}
                </div>
                <main>
                    {children}
                </main>
            </div>
            <SpotlightBeam beamColor={beamColor} />
        </div>
    )
}