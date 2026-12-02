"use client";

import {useLayoutEffect} from "react";
import {MdDarkMode} from "react-icons/md";
import {ImSun} from "react-icons/im";

// Same rule as the inline script in layout.js: saved choice first, then the system setting.
function prefersDark() {
    try {
        const saved = localStorage.getItem("theme");
        if (saved) return saved === "dark";
    } catch {
        // Storage is blocked: fall through to the system setting.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

// The theme lives in the `dark` class on <html>, so the icons switch in CSS and every toggle stays in sync.
export default function DarkMode({className = "text-[30px]"}) {
    // Strict Mode's dev remount resets <html> to its JSX class and drops `dark`; put it back before paint.
    useLayoutEffect(() => {
        document.documentElement.classList.toggle("dark", prefersDark());
    }, []);

    const toggle = () => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {
            // Storage is blocked: the choice just won't survive a reload.
        }
    };

    return (
        <button type="button" onClick={toggle} aria-label="Toggle dark mode" className={`cursor-pointer ${className}`}>
            <ImSun className="dark:hidden" />
            <MdDarkMode className="hidden dark:block" />
        </button>
    );
}
