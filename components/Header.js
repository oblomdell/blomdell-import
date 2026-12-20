"use client";

import { useEffect, useRef, useState } from "react";
import { makeOthersInert, trapTab } from "@/lib/a11y";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo-blue.jpeg";

const navItems = [
    { href: "/produkter/", label: "PRODUKTER" },
    { href: "/privatimport/", label: "PRIVATIMPORT" },
    { href: "/restaurangkund/", label: "RESTAURANGKUND" },
    // { href: "/om-oss/", label: "OM OSS" },
    { href: "/kontakt/", label: "KONTAKT" },
];

// Jämför sökvägar oberoende av avslutande snedstreck ("/produkter" === "/produkter/").
const normalize = (path) => path.replace(/(.)\/$/, "$1");

function NavLinks({ pathname, onClick }) {
    return navItems.map(({ href, label }) => {
        const active = normalize(pathname) === normalize(href);
        return (
            <li key={label}>
                <Link
                    href={href}
                    onClick={onClick}
                    aria-current={active ? "page" : undefined}
                    className={`${
                        active ? "text-blue-950 underline" : ""
                    } inline-block py-1 -my-1 hover:underline focus:underline underline-offset-4`}
                >
                    {label}
                </Link>
            </li>
        );
    });
}

function Logo({ className, eager = false }) {
    return (
        <Image
            className={className}
            src={logo}
            alt="Blomdell Import logo"
            loading={eager ? "eager" : "lazy"}
        />
    );
}

export default function Header() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const openButtonRef = useRef(null);
    const restoreFocus = useRef(false);
    // restore=true (✕ eller Esc): fokus tillbaka till menyknappen. Vid sidbyte via
    // en menylänk ska fokus inte flyttas dit.
    const closeMenu = (restore = true) => {
        restoreFocus.current = restore === true;
        setMenuOpen(false);
    };

    // Mobilmenyn: stäng med Esc, håll Tab inne i menyn, gör sidan bakom overksam
    // och lås skrollning medan den är öppen.
    useEffect(() => {
        if (!menuOpen) {
            if (restoreFocus.current) openButtonRef.current?.focus();
            restoreFocus.current = false;
            return;
        }
        const onKeyDown = (e) => {
            if (e.key === "Escape") closeMenu();
            trapTab(e, menuRef.current);
        };
        document.addEventListener("keydown", onKeyDown);
        // Blir fönstret så brett att mobilmenyn döljs (md, t.ex. surfplatta som vrids eller
        // utzoomning) stängs den – annars skulle sidan bakom förbli låst.
        const desktop = window.matchMedia("(min-width: 768px)");
        const onDesktop = (e) => e.matches && closeMenu(false);
        desktop.addEventListener("change", onDesktop);
        document.body.style.overflow = "hidden";
        const content = [document.getElementById("innehall"), document.querySelector("footer")].filter(Boolean);
        content.forEach((el) => (el.inert = true));
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            desktop.removeEventListener("change", onDesktop);
            document.body.style.overflow = "";
            content.forEach((el) => (el.inert = false));
        };
    }, [menuOpen]);

    return (
        <header className="pt-5 mb-12 flex flex-col items-center">
            {/* Desktop navigation */}
            <nav className="hidden md:block font-bold text-sm mb-5" aria-label="Huvudmeny">
                <ul className="flex gap-14">
                    <NavLinks pathname={pathname} />
                </ul>
            </nav>

            {/* Mobile navigation */}
            <div className="md:hidden flex items-center justify-between w-full px-5">
                <Link href="/" className="flex justify-center" aria-label="Gå till startsidan">
                    <Logo className="h-16 w-auto" eager />
                </Link>
                <button
                    ref={openButtonRef}
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    className="text-2xl p-2 -m-2"
                    aria-label="Öppna meny"
                    aria-expanded={menuOpen}
                    aria-controls="mobilmeny"
                >
                    ☰
                </button>
            </div>

            {/* Mobilmeny: lägger sig ovanpå sidan i stället för att trycka ner innehållet */}
            {menuOpen && (
                <div
                    id="mobilmeny"
                    ref={menuRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Meny"
                    className="md:hidden fixed inset-0 z-50 bg-white border-8 border-blue-950 flex flex-col overflow-y-auto"
                >
                    <div className="flex items-center justify-between w-full px-5 pt-5">
                        <Link href="/" onClick={() => closeMenu(false)} aria-label="Gå till startsidan">
                            <Logo className="h-16 w-auto" />
                        </Link>
                        <button
                            type="button"
                            onClick={() => closeMenu(true)}
                            className="text-2xl p-2 -m-2"
                            aria-label="Stäng meny"
                            autoFocus
                        >
                            ✕
                        </button>
                    </div>
                    <nav className="flex flex-col items-center pt-10" aria-label="Huvudmeny">
                        <ul className="flex flex-col items-center gap-6 text-lg">
                            <NavLinks pathname={pathname} onClick={() => closeMenu(false)} />
                        </ul>
                    </nav>
                </div>
            )}

            {/* Desktop logo */}
            <Link href="/" className="hidden md:block" aria-label="Gå till startsidan">
                <Logo className="max-w-full h-24 w-auto" eager />
            </Link>
        </header>
    );
}
