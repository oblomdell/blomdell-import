import Image from "next/image";
import Link from "next/link";
import OrderButton, { OutOfStockLabel } from "@/components/OrderButton";
import { formatPrice, productName } from "@/lib/products";

// Kortbildens storlek – används också när bilderna förladdas (se app/layout.js).
export const cardImage = {
    width: 640,
    height: 640,
    sizes: "(min-width: 640px) 384px, 100vw",
};

export default function Card({ product, headingLevel = "h2", eager = false }) {
    const Heading = headingLevel;
    const { imageSrc, brand, collection, title, price, productId, orderLink, outOfStock } =
        product;
    const href = `/produkter/${productId}/`;

    return (
        <div className="w-full max-w-sm mx-auto rounded overflow-hidden shadow-xl border">
            {/* Bildlänken är en extra klickyta för mus/finger; skärmläsare och tangentbord använder "Läs mer". */}
            <Link href={href} tabIndex={-1} aria-hidden="true">
                {/* <picture>: React lägger annars automatiskt in en <link rel="preload"> för bilden.
                    Den behövs inte (bilden finns redan i sidans HTML) och blev oanvänd – med en
                    varning i konsolen – när webbläsaren redan hade en större version i cachen. */}
                <picture>
                    <Image
                        // Fast bildyta (h-80, full bredd) så att kortet inte hoppar när bilden laddats.
                        className="w-full h-80 object-contain"
                        src={imageSrc}
                        alt={productName(product)}
                        {...cardImage}
                        loading={eager ? "eager" : "lazy"}
                    />
                </picture>
            </Link>
            <div className="text-center pb-4">
                <p className="text-gray-700 pb-2">{brand}</p>

                {collection ? (
                    <p className="font-bold">{collection}</p>
                ) : (
                    <p className="invisible" aria-hidden="true">
                        Placeholder
                    </p>
                )}

                <Heading className="font-bold">{title}</Heading>
                <p className="mb-3">{formatPrice(price)}</p>

                <OutOfStockLabel outOfStock={outOfStock} />

                <div className="flex flex-col items-center space-y-2">
                    <Link href={href} className="underline">
                        Läs mer<span className="sr-only"> om {productName(product)}</span>
                    </Link>
                    <OrderButton
                        orderLink={orderLink}
                        outOfStock={outOfStock}
                        productName={productName(product)}
                        askHref={`${href}#fraga`}
                    />
                </div>
            </div>
        </div>
    );
}
