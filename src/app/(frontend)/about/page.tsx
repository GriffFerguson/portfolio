import { Metadata } from "next";
import "@/styles/about.scss";

export const metadata: Metadata = {
    title: "About | Griffin Ferguson"
}

export default function Page() {
    return (
        <main className="about">
            <div className="bi-fold">
                <img id="portrait" src="/headshot.jpg" alt="Picture of Griffin" />
                <article>
                    <h1>Hi, I'm Griffin.</h1>
                    <p>
                        From a young age I've had a fascination behind the technologies that make us go "wow." From my time at theme parks, where I'd constantly be looking behind me to see the next effect, to 
                    </p>
                </article>
            </div>
        </main>
    )
}