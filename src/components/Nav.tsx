import "@/styles/nav.scss";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav id="main-nav">
            <Link href={"/"}>
                <img src="/logo.png" alt="Logo" />
            </Link>
            <div id="nav-links">
                <Link href={"/"}>Home</Link>
                <Link href={"/#about"}>About</Link>
                <Link href={"/portfolio"}>Portfolio</Link>
                <Link href={"/resume"}>Resume</Link>
            </div>
        </nav>
    )
}