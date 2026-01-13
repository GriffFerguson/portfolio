import PortfolioImage from "@/components/Portfolio/PortfolioImage";
import { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
const items: PortfolioItem[] = require("../../portfolio.json");

type Params = {
    params: Promise<{
        projectSlug: string,
    }>
}

export async function generateMetadata({params}: Params): Promise<Metadata> {
    const projectSlug = (await params).projectSlug;

    const project = items.find(item => {
        return item.slug === projectSlug
    })!;

    return {
        title: `${project.showName} | Griffin Ferguson's Portfolio`,
        description: project.description
    }
}

export default async function Page({params}: Params) {
    const projectSlug = (await params).projectSlug;
    const project = items.find(item => {
        return item.slug === projectSlug
    })!;

    return (
        <div className="relative-positioner">
            <h1>{project.showName}</h1>
            <main>
                <section className="bi-fold">
                    <article>
                        {project.location && <p><b>Location:</b> {project.location}<br/></p>}
                        {project.role && <p><b>Role:</b> {project.role}<br/></p>}
                        {project.dates.start && <p>
                            {project.dates.start} - {project.dates.end ? project.dates.end : "present"}<br/>
                        </p>}
                    </article>
                    <article>
                        {project.description && <p>{renderText(project.description)}</p>}
                        {project.extraInformation && <p>{renderText(project.extraInformation)}</p>}
                    </article>
                </section>
                <hr></hr>
                <section className="image-gallery">
                    {project.images.map(image => {
                        return <PortfolioImage path={image} showName={project.showName} key={image} />
                    })}
                </section>
            </main>
        </div>
    )
}

function renderText(string: string) {
    let arr = string.replace(/\\r\\n/g, "\n").split("\n");
    return arr.map((str, index) => {
        return <Fragment key={index}>
            <span>{str}</span>
            {index != arr.length - 1 && <br/>}
        </Fragment>
    })
}