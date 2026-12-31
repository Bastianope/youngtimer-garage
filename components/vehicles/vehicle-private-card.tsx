import Link from "next/link";
import { hasPrivateDetails, type VehiclePrivateDetails } from "@/lib/queries/vehicle-private-details";

type Props = {
  vehicleId: string;
  details: VehiclePrivateDetails;
};

function formatPressure(value: number | null) {
  return value === null ? null : `${value.toLocaleString("fr-FR", { minimumFractionDigits: 1 })} bar`;
}

// Encart réservé au propriétaire : plaque, pneus, pressions et huile. Jamais affiché aux visiteurs.
export function VehiclePrivateCard({ vehicleId, details }: Props) {
  const editHref = `/vehicules/${vehicleId}/modifier`;

  if (!hasPrivateDetails(details)) {
    return (
      <section className="mt-6 rounded-md border border-dashed border-neutral-300 p-4">
        <h2 className="text-sm font-medium text-neutral-700">Infos privées</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Note ta plaque, la dimension et la pression de tes pneus et ton huile moteur pour les retrouver au moment de
          commander. Ces infos ne sont visibles que par toi.
        </p>
        <Link href={editHref} className="mt-3 inline-flex rounded-md border border-neutral-300 px-3 py-2 text-sm">
          Ajouter mes infos
        </Link>
      </section>
    );
  }

  const sameTires = !details.tireSizeRear || details.tireSizeRear === details.tireSizeFront;
  const rows: { label: string; value: string }[] = [];
  if (details.tireSizeFront) {
    rows.push({ label: sameTires ? "Pneus avant et arrière" : "Pneus avant", value: details.tireSizeFront });
  }
  if (!sameTires && details.tireSizeRear) rows.push({ label: "Pneus arrière", value: details.tireSizeRear });
  const front = formatPressure(details.tirePressureFront);
  const rear = formatPressure(details.tirePressureRear);
  if (front || rear) {
    rows.push({ label: "Pression", value: [front && `AV ${front}`, rear && `AR ${rear}`].filter(Boolean).join(" · ") });
  }
  if (details.engineOil) rows.push({ label: "Huile moteur", value: details.engineOil });

  return (
    <section className="mt-6 rounded-md border border-neutral-200 p-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-sm font-medium text-neutral-700">
          Infos privées <span className="font-normal text-neutral-500">(visibles par toi seul)</span>
        </h2>
        <Link href={editHref} className="text-sm text-neutral-500 underline">
          Modifier
        </Link>
      </div>
      {details.licensePlate && (
        <p className="mt-3 inline-block rounded border-2 border-neutral-900 bg-white px-3 py-1 font-mono text-lg font-semibold tracking-wider">
          {details.licensePlate}
        </p>
      )}
      {rows.length > 0 && (
        <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {rows.map((row) => (
            <div key={row.label}>
              <dt className="text-xs text-neutral-500">{row.label}</dt>
              <dd className="text-sm">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
