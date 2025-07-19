import { getPayload } from "payload";
import config from "@payload-config";
import { Metadata } from "next";

type Params = {
    params: Promise<{
        projectSlug: string,
    }>,
    // searchParams: Promise<undefined>
}

let demo = {
    title: "\"The Little Mermaid\"",
    description: "Musical production at Stratford High School."
}

export async function generateMetadata({params}: Params): Promise<Metadata> {
    const project = demo;
    return {
        title: `${project.title} | The Website of Griffin Ferguson`,
        description: project.description
    }
}

export default async function Page({params}: Params) {
    const payload = await getPayload({config});
    const project = demo;


    return (
        <div id="content-container">
            <main>
                <button>&#x2190; Go back</button>
                <h1>{project.title}</h1>
            </main>
        </div>
    )
}