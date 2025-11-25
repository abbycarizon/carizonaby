"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "Works", href: "/works" },
        { name: "About", href: "/about" },
        { name: "Contact Me", href: "/contact" },
    ];

    return (
        <nav className="w-full bg-black text-pink-200 sticky top-0 z-50 shadow-md">
            {/* ✅ Centered container same as the main layout */}
            <div className="max-w-6xl mx-auto px-4 flex justify-between items-center py-4">
                <h1 className="font-bold text-2xl tracking-wide text-pink-200">
                    Abigail Carizon
                </h1>

                <div className="flex gap-6">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`font-medium px-3 py-1 rounded-lg transition 
                                hover:bg-pink-200/20 hover:text-black
                                ${
                                pathname === link.href
                                    ? "bg-pink-200/40 text-black font-semibold"
                                    : ""
                            }
                            `}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}

