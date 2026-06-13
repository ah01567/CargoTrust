import { Link } from "wouter";
import { Barcode, Calendar, Package, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chauffeurName, chauffeurParcels, chauffeurTrip, getChauffeurStats } from "@/lib/mock-chauffeur-data";

export default function ChauffeurHome() {
  const stats = getChauffeurStats();

  return (
    <div className="space-y-6">
      <section className="md:flex md:items-end md:justify-between">
        <div>
        <p className="text-sm font-medium text-slate-400">Bonjour,</p>
        <h1 className="text-2xl font-black text-[#152342] md:text-3xl">{chauffeurName}</h1>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.9fr)]">
      <section className="dark-panel rounded-2xl p-5 text-white md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Truck className="h-4 w-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-[0.18em] text-white/55">Trajet actuel</span>
        </div>
        <h2 className="text-xl font-black md:text-2xl">
          {chauffeurTrip.departureCity} → {chauffeurTrip.destinationCity}
        </h2>
        <div className="mt-3 flex items-center gap-2 text-sm font-medium text-white/65">
          <Calendar className="h-4 w-4" />
          {new Date(chauffeurTrip.departureDate).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
        <div className="mt-5 rounded-xl bg-white/10 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Colis assignés</span>
            <span className="text-lg font-black text-primary">{chauffeurParcels.length}</span>
          </div>
        </div>
      </section>

      <div className="space-y-5">
      <Link href="/chauffeur/scanner" className="block">
        <Button className="h-14 w-full rounded-2xl bg-primary text-base font-black text-white shadow-lg shadow-orange-950/15 hover:bg-primary/90">
          <Barcode className="mr-2 h-5 w-5" />
          Scanner un code-barres
        </Button>
      </Link>

      <section className="grid grid-cols-3 gap-3">
        <Stat label="Chargé" value={stats.loaded} />
        <Stat label="En route" value={stats.enRoute} />
        <Stat label="Livrés" value={stats.delivered} />
      </section>
      </div>
      </div>

      <Link href="/chauffeur/trip" className="block">
        <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-dashboard">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-primary">
              <Package className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-black">Voir mon trajet</p>
              <p className="text-xs font-medium text-slate-400">Liste des colis assignés</p>
            </div>
          </div>
          <span className="text-lg font-black text-slate-300">→</span>
        </div>
      </Link>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-dashboard">
      <div className="text-2xl font-black text-[#152342]">{value}</div>
      <div className="mt-1 text-xs font-bold text-slate-400">{label}</div>
    </div>
  );
}
