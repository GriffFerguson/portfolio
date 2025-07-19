import { getPayload } from "payload";
import config from "@payload-config";
import { Metadata } from "next";
import Link from "next/link";
import { formatDateFromDateString } from "@/app/utilities/date";
import { RichText } from "@payloadcms/richtext-lexical/react";

type Params = {
    params: Promise<{
        projectSlug: string,
    }>
}

let demo = {
    title: "\"The Little Mermaid\"",
    description: "Musical production at Stratford High School."
}

export async function generateMetadata({params}: Params): Promise<Metadata> {
    const projectSlug = (await params).projectSlug;
    const payload = await getPayload({config});
    const results = await payload.find({
        collection: "portfolio-items",
        limit: 1,
        where: {
            slug: {
                equals: projectSlug
            }
        }
    });
    const project = results.docs[0];

    return {
        title: `${project.title} | Griffin Ferguson`,
        description: project.description
    }
}

export default async function Page({params}: Params) {
    const projectSlug = (await params).projectSlug;
    const payload = await getPayload({config});
    const results = await payload.find({
        collection: "portfolio-items",
        limit: 1,
        where: {
            slug: {
                equals: projectSlug
            }
        }
    });

    if (results.docs.length == 0) {
        return (
            <>
                <h1>Whoops! This project doesn't exist!</h1>
                <p><Link href="/portfolio">Click here</Link> to head back to the homepage of my portfoilio</p>
            </>
        )
    }
    const project = results.docs[0];

    return (
        <>
            <h1>{project.title}</h1>
            <div className="summary">
                <article>
                    {project.location && <p><b>Location:</b> {project.location}<br/></p>}
                    {project.role && <p><b>Role:</b> {project.role}<br/></p>}
                    {project.start_date && <p>
                        <b>Duration:</b> {formatDateFromDateString(project.start_date)} - {project.end_date ? formatDateFromDateString(project.end_date) : "present"}<br/>
                    </p>}
                </article>
                <article>
                    {project.extrainfo && <RichText data={project.extrainfo} disableContainer />}
                </article>
            </div>
            <article>
                <h2>About this project</h2>
                <RichText data={project.article!} disableContainer />
            </article>
        </>
    )
}