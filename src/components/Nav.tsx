import "@/styles/nav.css";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav>
            <Link href={"/portfolio"}>Portfolio</Link>
        </nav>
    )
}