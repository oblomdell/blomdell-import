/**
 * Faktatabell (etikett + värde). Varje rad ligger i en egen <div> så att HTML:en
 * är giltig (en <dl> får inte blanda <div>-grupper med lösa <dt>/<dd>).
 * På mobil står etiketten ovanför värdet, från 640 px bredvid varandra.
 * rows: [["Etikett", "Värde"], ...]
 */
export default function FactList({ rows }) {
    return (
        <dl className="grid grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)] gap-x-6 sm:gap-y-2 h-fit">
            {rows.map(([label, value]) => (
                <div key={label} className="contents">
                    <dt className="text-sm sm:text-base text-gray-600">{label}</dt>
                    <dd className="break-words mb-3 sm:mb-0">{value}</dd>
                </div>
            ))}
        </dl>
    );
}
