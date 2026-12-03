import BackgroundSlideshow from "@/components/BackgroundSlideshow";
import Link from "next/link";
import "@/styles/about.scss";

export default function Home() {
    return (
        <BackgroundSlideshow>
            <header>
                <h1>Griffin Ferguson</h1>
                <p className="tagline">Lighting Designer</p>
                <p role="navigation">
                    <Link href="/#about">About</Link>
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    <Link href="/portfolio">Portfolio</Link>
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    <Link href="/resume">Resume</Link>
                </p>
            </header>
            <section id="about">
                <h2>About</h2>
                <div id="about-content">
                    <img src="/headshot.jpg" alt="Picture of Griffin Ferguson" />
                    <article>
                        <p>Griffin Ferguson is a Texas/Illinois-based lighting designer dedicated to creating artful, immersive, and atmospheric experiences to assist in engaging the audience in the story being told on stage. He believes lighting is a tool to blend all artistic elements together into a single fictional world. He has worked on shows with a variety of different needs and scales, ranging from small touring one-act plays, to black boxes, to high-end musical plots, and everything in between.</p>
                        <p>
                            He is currently completing his BFA in Theatre with a concentration in Lighting Design & Technology from the University of Illinois Urbana-Champaign, where he works as a lighting technician in the Krannert Center for Performing Arts and the historic Foellinger Auditorium (where he also serves as a production manager). In addition to furthering his skills in lighting design, he aims to become more proficient in areas related to projections, rigging, and special effects.
                            <br/>
                            Before moving to Illinois, he worked a variety of freelance design jobs for schools and small productions in his local area.
                        </p>
                        <p>In 2025, he was recognized with the Outstanding Lighting Design award at the Tommy Tune Awards, a city-wide theatrical awards competition in Houston, Texas.</p>
                    </article>
                </div>
                <h2>Contact</h2>
                <p>
                    <b>Email:</b> <a href="mailto:griffin@griffinferguson.org">griffin@griffinferguson.org</a>
                    <br/>
                    <b>Phone:</b> (832) 888-1184 
                    {/* <em>(text is preferred over non-scheduled calls)</em> */}
                </p>
                <p>
                    <a 
                        href="https://www.linkedin.com/in/griffin-ferguson-9039b0380"
                        target="_blank"
                        rel="noopener noreferrer"
                    >LinkedIn</a>
                </p>
            </section>
        </BackgroundSlideshow>
    );
}