import Link from "next/link";
import "@/styles/error.scss";

export default function NotFound() {
    return <>
        <main className="error">
            <h1>Whoops! We couldn't put a spotlight on that.</h1>
            <p>
                It looks like this page doesn't exist. Try going to the <Link href="/">homepage</Link> and navigating again.
            </p>
        </main>
    </>
}