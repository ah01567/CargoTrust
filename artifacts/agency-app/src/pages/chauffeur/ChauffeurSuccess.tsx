import { Link } from "wouter";
import { Barcode, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type LastUpdate = {
  parcelNumber: string;
  status: string;
  timestamp: string;
};

export default function ChauffeurSuccess() {
  const update = readLastUpdate();

  return (
    <div className="flex min-h-[calc(100dvh-160px)] items-center justify-center py-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-dashboard">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h1 className="mt-5 text-2xl font-black">Statut mis à jour</h1>
        <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-left">
          <Row label="Colis" value={update?.parcelNumber ?? "CT-2026-58392"} />
          <Row label="Nouveau statut" value={update?.status ?? "En route"} />
          <Row
            label="Horodatage"
            value={new Date(update?.timestamp ?? Date.now()).toLocaleString("fr-FR", {
              dateStyle: "short",
              timeStyle: "short",
            })}
          />
        </div>
        <Link href="/chauffeur/scanner" className="mt-5 block">
          <Button className="h-11 w-full rounded-xl bg-primary font-black text-white hover:bg-primary/90">
            <Barcode className="mr-2 h-5 w-5" />
            Scanner un autre code-barres
          </Button>
        </Link>
      </section>
    </div>
  );
}

function readLastUpdate(): LastUpdate | null {
  try {
    const raw = window.localStorage.getItem("cargotrust_chauffeur_last_update");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0">
      <span className="text-sm font-medium text-slate-400">{label}</span>
      <span className="text-sm font-black text-[#152342]">{value}</span>
    </div>
  );
}
