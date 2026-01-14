"use client";
import "@/styles/Slideshow.scss";
import { JSX, ReactNode, useEffect, useState } from "react";

const Images: Array<{src: string, alt: string}> = [
    // {src: "/lonestar_maintenance.jpg", alt: "A moving light undergoing maintenance."},
    {src: "/hc_movers.jpg", alt: "A colorful display of moving lights with haze."},
    {src: "/bye_bye_birdie1.jpg", alt: "Production of Bye Bye Birdie. Photography by Suzann Herrmann."},
    // {src: "/bye_bye_birdie2.jpg", alt: "Production of Bye Bye Birdie. Photography by Suzann Herrmann."},
    {src: "/bye_bye_birdie3.jpg", alt: "Production of Bye Bye Birdie. Photography by Suzann Herrmann."},
    {src: "/bye_bye_birdie4.jpg", alt: "Production of Bye Bye Birdie. Photography by Suzann Herrmann."},
    {src: "/clue1.png", alt: "Production of Clue."},
    {src: "/clue2.jpg", alt: "Production of Clue."},
    {src: "/tptgw1.jpg", alt: "Production of The Play That Goes Wrong."},
    {src: "/tptgw2.jpg", alt: "Production of The Play That Goes Wrong."},
    {src: "/tlm1.jpg", alt: "Production of The Little Mermaid."},
    {src: "/tlm2.jpg", alt: "Production of The Little Mermaid."},
    {src: "/mamma-mia1.jpg", alt: "Production of Mamma Mia."},
    {src: "/mamma-mia2.jpg", alt: "Production of Mamma Mia."},
    {src: "/mamma-mia3.jpg", alt: "Production of Mamma Mia."},
]

const InitialZIndex = 0;

export default function BackgroundSlideshow({children}: {children: ReactNode}) {
    let usedNumbers = new Array<number>();
    const [order, setOrder] = useState(Images.map((image, i) => {
        let randNum = Math.floor(Math.random() * Images.length);
        while (usedNumbers.indexOf(randNum) != -1) {
            randNum = Math.floor(Math.random() * Images.length)
        }
        usedNumbers.push(randNum);
        return randNum;
        // return i;
    }))
    const [elems, setElems] = useState<JSX.Element[]>();

    useEffect(() => {
        setElems(Images.map((image, i) => {
            return <BackgroundImage src={image.src} alt={image.alt} order={order[i]} key={i} />;
        }));
        
        setTimeout(() => {
            let tempOrder = order.map((currentPlace) => {
                return currentPlace - 1 < -1 ? Images.length - 2 : currentPlace - 1;
            });
            setOrder(tempOrder);
        }, 8500)
    }, [order]);
    
    return (
        <>
            <div id="background-slideshow-wrapper">
                {elems}
            </div>
            <main id="background-slideshow-main">
                {children}
            </main>
        </>
    )
}

type BackgroundImageProps = {
    src: string,
    alt: string,
    active?: boolean,
    inactive?: boolean,
    order: number
}

function BackgroundImage({src, alt, active, order}: BackgroundImageProps) {
    return <img 
        src={src} 
        alt={alt} 
        className={order == -1 ? "transition" : ""} 
        style={{
            zIndex: order == -1 ? 2 : InitialZIndex - order
        }}
    />
}