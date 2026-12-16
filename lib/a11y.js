// Hjälpfunktioner för tillgänglighet (körs i webbläsaren).

/**
 * Gör allt i <body> utom `keep` overksamt (inert): går inte att tabba till och
 * döljs för skärmläsare. Returnerar en funktion som återställer.
 */
export function makeOthersInert(keep) {
    const others = [...document.body.children].filter(
        (el) => el !== keep && !el.contains(keep) && el.tagName !== "SCRIPT" && !el.inert
    );
    others.forEach((el) => (el.inert = true));
    return () => others.forEach((el) => (el.inert = false));
}

/** Håller Tab/Shift+Tab inom `container` (för dialoger som mobilmenyn). */
export function trapTab(event, container) {
    if (event.key !== "Tab" || !container) return;
    const focusables = [
        ...container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    ].filter((el) => el.getClientRects().length);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}
