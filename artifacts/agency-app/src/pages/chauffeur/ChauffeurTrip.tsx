import { useState } from "react";
import { Link } from "wouter";
import { Calendar, Package, Truck } from "lucide-react";
import { chauffeurParcels, chauffeurTrip, getStatusTone } from "@/lib/mock-chauffeur-data";

const filters = [
  { label: "All", value: "all" },
  { label: "Chargé", value: "loaded" },
  { label: "En route", value: "route" },
  { label: "Livrés", value: "delivered" },
] as const;

type FilterValue = (typeof filters)[number]["value"];

export default function ChauffeurTrip() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const parcels = chauffeurParcels.filter((parcel) => {
    if (filter === "loaded") return parcel.status === "Chargé camion";
    if (filter === "route") return ["En route", "À la frontière", "Arrivé au pays de destination"].includes(parcel.status);
    if (filter === "delivered") return parcel.status === "Livré";
    return true;
  });

  return (
    <div className="space-y-6">
      <section className="md:flex md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-black md:text-3xl">Mon Trajet</h1>
          <p className="mt-1 text-sm font-medium text-slate-400">Colis assignés au trajet actuel.</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-dashboard">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-primary">
            <Truck className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-black">
              {chauffeurTrip.departureCity} → {chauffeurTrip.destinationCity}
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              Date départ:{" "}
              {new Date(chauffeurTrip.departureDate).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-black transition ${
              filter === item.value ? "border-[#152342] bg-[#152342] text-white" : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {parcels.map((parcel) => (
          <Link key={parcel.id} href={`/chauffeur/colis/${parcel.id}`} className="block">
            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-dashboard">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-primary">
                  <Package className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-black">{parcel.number}</div>
                  <div className="mt-1 text-sm font-medium text-slate-400">
                    {parcel.destinationCity}, {parcel.destinationCountry}
                  </div>
                  <span className={`mt-3 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusTone(parcel.status)}`}>
                    {parcel.status}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
