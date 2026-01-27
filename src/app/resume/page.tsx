import type { Metadata } from "next";
import "@/styles/resume.scss";

export const metadata: Metadata = {
  title: "Resume | Griffin Ferguson Design",
  description: "Lighting design by Griffin Ferguson",
};

export default function Page() {
    return (
        <main className="resume">
            <iframe src="/resume.pdf" title="Griffin Ferguson's Resume"></iframe>
            <p>Updated January 26, 2026</p>
        </main>
    )
}