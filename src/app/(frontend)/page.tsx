import Spotlight from "@/components/Spotlight/Spotlight";
import Link from "next/link";

export default function Home() {
    return (
        <Spotlight>
            <h1>Hi, I'm Griffin Ferguson.</h1>
            <p className="emphasized">
                Entreprenuer
                &#8226;
                System Administrator
                &#8226;
                Full-stack Web Developer
                &#8226;
                Lighting Designer
                &#8226;
                Entertainment Electrician
            </p>
            <p>
                I use technology to entertain, inspire, and educate. My experiences in entertainment, engineering, and business allow me to have a one-of-a-kind viewpoint in the completion of projects, ranging from award-winning theatrical productions, to custom software solutions for complex problems, to pioneering community-outreach programs.
            </p>
            <div id="quick-links">
                <Link href="/about">About me</Link>
                <Link href="/portfolio">Portfolio</Link>
            </div>
        </Spotlight>
    );
}