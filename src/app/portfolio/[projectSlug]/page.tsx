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

export default function Page({params}: Params) {
    const project = demo;

    return (
        <div id="content-container">
            <main>
                <h1>{project.title}</h1>
            </main>
        </div>
    )
}