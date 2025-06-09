"use client";
import Link from "next/link";
import { ReactNode } from "react";

type PortfolioItemProps = {
    img: string,
    title: string,
    link: string,
    children?: ReactNode
}

export default function PortfolioItem(props: PortfolioItemProps) {
    return (
        <Link href={props.link} className="portfolio-item">
            <div className="portfolio-item-thumbnail" role="img" style={{
                backgroundImage: `url(${props.img})`
            }} title={props.title}></div>
            <div className="portfolio-item-description">
                <h3>{props.title}</h3>
                {props.children}
            </div>
        </Link>
    )
}