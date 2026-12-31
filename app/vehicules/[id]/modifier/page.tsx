import { notFound } from "next/navigation";
import { getVehicleByIdForOwner } from "@/lib/queries/vehicles";
import { updateVehicleAction } from "./actions";
import { VehicleEditForm } from "@/components/vehicles/VehicleEditForm";
import { getVehiclePrivateDetails } from "@/lib/queries/vehicle-private-details";

export default async function ModifierVehiculePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleByIdForOwner(id);

  if (!vehicle) {
    notFound();
  }

  const privateDetails = await getVehiclePrivateDetails(vehicle.id);
  const boundUpdateAction = updateVehicleAction.bind(null, vehicle.id);

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold">Modifier le véhicule</h1>
      <VehicleEditForm vehicle={vehicle} privateDetails={privateDetails} updateAction={boundUpdateAction} />
    </div>
  );
}