"use client";

import { useEffect, useState } from "react";

/**
 * Knapp som kopierar en text (t.ex. e-postadressen) – för den som inte har ett
 * e-postprogram och därför inte kan använda mejllänken. Resultatet läses upp
 * av skärmläsare (aria-live) och visas en kort stund.
 */
export default function CopyButton({ text, label = "Kopiera", className = "" }) {
    const [status, setStatus] = useState("");

    useEffect(() => {
        if (!status) return;
        const timer = setTimeout(() => setStatus(""), 3000);
        return () => clearTimeout(timer);
    }, [status]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setStatus("Kopierad!");
        } catch {
            setStatus("Kunde inte kopiera – markera adressen och kopiera den själv.");
        }
    };

    return (
        <span className="inline-flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
            <button
                type="button"
                onClick={copy}
                className={`rounded-md border border-blue-950 px-3 py-1 text-sm text-blue-950 hover:bg-blue-950 hover:text-white transition ${className}`}
            >
                {label}
            </button>
            <span role="status" className="text-sm text-gray-700">
                {status}
            </span>
        </span>
    );
}
