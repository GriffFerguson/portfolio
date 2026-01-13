import PortfolioImage from "@/components/Portfolio/PortfolioImage";
import { Metadata } from "next";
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
    console.log(project)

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
        <>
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
                        {project.description && <p>{project.description}</p>}
                        {project.extraInformation && <p>{project.extraInformation}</p>}
                    </article>
                </section>
                <hr></hr>
                <section className="image-gallery">
                    {project.images.map(image => {
                        return <PortfolioImage path={image} showName={project.showName} key={image} />
                    })}
                </section>
            </main>
        </>
    )
}