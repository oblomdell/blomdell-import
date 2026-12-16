import { WINE_INFO, WINE_ALLERGENS, WINE_STORAGE, WINE_SUGAR, WINE_VOLUME } from "@/lib/wines";
import FactList from "@/components/FactList";

/** Sektion under vinet: doft och smak, serveras till, framställning och fakta. */
export default function WineInfo({ product }) {
    const info = WINE_INFO[product.productId];
    if (!info) return null;

    return (
        <section aria-labelledby="om-vinet" className="mt-10">
            <h2 id="om-vinet" className="text-xl mb-6 pb-2 border-b border-gray-300">
                Om vinet
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <div>
                        <h3 className="font-semibold mb-2">Doft och smak</h3>
                        <div className="leading-relaxed text-gray-800 space-y-2">
                            {info.notes.map((text) => (
                                <p key={text}>{text}</p>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Serveras till</h3>
                        <p className="leading-relaxed text-gray-800">{info.food}</p>
                    </div>

                    {info.making && (
                        <div>
                            <h3 className="font-semibold mb-2">Framställning</h3>
                            <p className="leading-relaxed text-gray-800">{info.making}</p>
                        </div>
                    )}
                </div>

                <FactList
                    rows={[
                        ["Producent", product.brand],
                        ...info.facts,
                        ["Volym", WINE_VOLUME],
                        ["Sockerhalt", WINE_SUGAR],
                        ["Allergener", WINE_ALLERGENS],
                        ["Förvaring", WINE_STORAGE],
                    ]}
                />
            </div>
        </section>
    );
}
