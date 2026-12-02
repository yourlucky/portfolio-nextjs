"use client";

import {useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";

const links = [
    {href: "/projects/ai", label: "AI"},
    {href: "/projects/full", label: "Full Stack"},
    {
        href: "/projects/manager",
        label: "Product Manager",
        extra: "sm:whitespace-nowrap whitespace-normal break-words max-w-[80px]",
    },
];

export default function ProjectsDropdown() {
    const pathname = usePathname(); // 현재 경로 가져오기
    // Remembering the path the menu was opened on closes it on any navigation, without an effect.
    const [openedOn, setOpenedOn] = useState(null);
    const isDropdownOpen = openedOn === pathname;

    return (
        <div className="relative">
            <button
                onClick={() => setOpenedOn(isDropdownOpen ? null : pathname)}
                aria-expanded={isDropdownOpen}
                className="hover:text-accent-blue dark:hover:text-accent-darkblue focus:outline-none"
            >
                PROJECTS
            </button>
            {isDropdownOpen && (
                <div className="absolute top-8 left-0 bg-white text-foreground sm:text-sm shadow-lg border rounded-md w-48 z-50">
                    {links.map(({href, label, extra = ""}) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => setOpenedOn(null)}
                            className={`block pl-2 py-2 hover:text-accent-blue dark:hover:text-accent-darkblue ${extra}`}
                        >
                            {label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
