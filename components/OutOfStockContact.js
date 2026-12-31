import CopyButton from "@/components/CopyButton";
import { CONTACT } from "@/lib/site";
import { linkClass } from "@/lib/styles";

/**
 * Visas på produktsidan i stället för "Beställ" när produkten är tillfälligt slut.
 * Kontaktuppgifterna står i klartext, så att det fungerar även för den som inte
 * har ett e-postprogram (då händer inget när man klickar på en mejllänk).
 * id="fraga": "Fråga om tillgänglighet" på produktkorten leder hit. På mobil skrollar
 * sidan till rutan (scroll-mt-24 lämnar pris och "Tillfälligt slut" synliga ovanför).
 * Från md står rutan bredvid bilden: marginalen (skärmhöjden minus rutans höjd, ~15rem)
 * gör att sidan stannar överst när hela rutan redan syns, och annars (låga skärmar)
 * bara skrollar så mycket att rutans nederkant kommer fram.
 */
export default function OutOfStockContact({ productName, className = "" }) {
    const subject = `Fråga om tillgänglighet – ${productName}`;
    return (
        <section
            id="fraga"
            tabIndex={-1}
            aria-labelledby="fraga-rubrik"
            className={`scroll-mt-24 md:scroll-mt-[calc(100vh-15rem)] rounded-md border border-gray-300 p-5 text-center md:text-left focus-visible:outline-none ${className}`}
        >
            <h2 id="fraga-rubrik" className="font-semibold mb-1">
                Fråga om tillgänglighet
            </h2>
            <p className="mb-4 text-gray-800">
                Hör av dig, så berättar vi när den finns igen.
            </p>
            <dl className="space-y-3">
                <div>
                    <dt className="text-sm text-gray-700">Telefon</dt>
                    <dd>
                        <a href={CONTACT.phoneHref} className={linkClass}>
                            {CONTACT.phone}
                        </a>
                    </dd>
                </div>
                <div>
                    <dt className="text-sm text-gray-700">E-post</dt>
                    <dd className="flex flex-col md:flex-row md:flex-wrap items-center gap-x-4 gap-y-2">
                        <a
                            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`}
                            className={linkClass}
                        >
                            {CONTACT.email}
                        </a>
                        <CopyButton
                            text={CONTACT.email}
                            label="Kopiera e-postadressen"
                        />
                    </dd>
                </div>
            </dl>
        </section>
    );
}
