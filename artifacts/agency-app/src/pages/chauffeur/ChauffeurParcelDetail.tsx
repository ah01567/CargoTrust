import { useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { Camera, CheckCircle2, MapPin, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ChauffeurStatus,
  chauffeurAllowedStatuses,
  chauffeurParcels,
  getStatusTone,
} from "@/lib/mock-chauffeur-data";

export default function ChauffeurParcelDetail() {
  const [, params] = useRoute("/chauffeur/colis/:id");
  const [, setLocation] = useLocation();
  const parcel = chauffeurParcels.find((item) => item.id === params?.id);
  const [selectedStatus, setSelectedStatus] = useState<ChauffeurStatus>("Chargé camion");
  const [note, setNote] = useState("");
  const [photoName, setPhotoName] = useState("");

  if (!parcel) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-dashboard">
        <p className="font-black">Colis introuvable</p>
        <Link href="/chauffeur/scanner" className="mt-4 block">
          <Button className="rounded-xl bg-primary font-black text-white">Retour au scanner</Button>
        </Link>
      </div>
    );
  }

  function submitUpdate() {
    const timestamp = new Date().toISOString();
    window.localStorage.setItem(
      "cargotrust_chauffeur_last_update",
      JSON.stringify({
        parcelNumber: parcel?.number,
        status: selectedStatus,
        timestamp,
        note,
        photoName,
      }),
    );
    setLocation("/chauffeur/success");
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
      <div className="space-y-5">
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-dashboard">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-primary">
            <Package className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-black">{parcel.number}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-400">
              <MapPin className="h-4 w-4 text-primary" />
              {parcel.destinationCity}, {parcel.destinationCountry}
            </p>
            <span className={`mt-3 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusTone(parcel.status)}`}>
              {parcel.status}
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-dashboard">
        <h2 className="mb-4 text-sm font-black uppercase tracking-wide text-slate-400">Historique</h2>
        <div className="space-y-5">
          {parcel.history.map((event, index) => (
            <div key={`${event.status}-${event.at}`} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                {index < parcel.history.length - 1 && <span className="mt-1 h-full w-px bg-slate-100" />}
              </div>
              <div className="pb-2">
                <p className="text-sm font-black">{event.status}</p>
                <p className="text-xs font-medium text-slate-400">
                  {new Date(event.at).toLocaleDateString("fr-FR")} ·{" "}
                  {new Date(event.at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-dashboard">
        <h2 className="mb-3 text-sm font-black uppercase tracking-wide text-slate-400">Mettre à jour le statut</h2>
        <div className="grid gap-3">
          {chauffeurAllowedStatuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`rounded-xl border px-3 py-3 text-left text-sm font-black transition ${
                selectedStatus === status
                  ? "border-primary bg-orange-50 text-primary"
                  : "border-slate-200 bg-white text-[#152342] hover:border-primary/40"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-bold">Remarque</span>
          <Textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Ajouter une remarque pour ce statut..."
            className="min-h-24 rounded-xl border-slate-200"
          />
        </label>

        <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-sm font-black text-slate-500 transition hover:border-primary/40 hover:text-primary">
          <Camera className="h-5 w-5" />
          {photoName || "Ajouter une photo"}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? "")}
          />
        </label>

        <Button onClick={submitUpdate} className="mt-4 h-11 w-full rounded-xl bg-primary font-black text-white hover:bg-primary/90">
          Confirmer la mise à jour
        </Button>
      </section>
      </div>
    </div>
  );
}
