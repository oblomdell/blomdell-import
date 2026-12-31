"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Vid sidbyte utan omladdning stannar fokus annars kvar på länken man klickade på
 * (t.ex. i menyn), så att "Hoppa till innehållet" hoppas över. Här flyttas fokus till
 * sidans topp vid varje sidbyte – som efter en omladdning – så att första Tab alltid
 * når hopplänken.
 *
 * Undantag: om fokus låg i ett element med data-keep-focus (variantknapparna på
 * tequilasidorna) hamnar fokus på den nyss valda varianten (aria-current="page"),
 * så att man kan fortsätta stega mellan dem.
 */
export default function RouteFocusReset() {
    const pathname = usePathname();
    const topRef = useRef(null);
    const previousPath = useRef(pathname);
    const focusWasInKeep = useRef(false);

    // Kom ihåg om fokus senast låg i ett data-keep-focus-område.
    useEffect(() => {
        const onFocusIn = (e) => {
            focusWasInKeep.current = !!e.target.closest?.("[data-keep-focus]");
        };
        document.addEventListener("focusin", onFocusIn);
        return () => document.removeEventListener("focusin", onFocusIn);
    }, []);

    useEffect(() => {
        // Bara vid verkligt sidbyte (inte vid första laddningen eller Reacts dubbelkörning i dev).
        if (previousPath.current === pathname) return;
        previousPath.current = pathname;
        // Länk till en del av sidan (t.ex. /produkter/x/#fraga): fokus dit, så att
        // skärmläsare och tangentbord fortsätter där sidan skrollats till.
        const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
        if (target) {
            if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
            return;
        }
        if (focusWasInKeep.current) {
            const current = document.querySelector('[data-keep-focus] [aria-current="page"]');
            if (current) {
                current.focus({ preventScroll: true });
                return;
            }
        }
        topRef.current?.focus({ preventScroll: true });
    }, [pathname]);

    return <span id="sidans-topp" ref={topRef} tabIndex={-1} className="sr-only" />;
}
