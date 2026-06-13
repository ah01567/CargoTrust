import { useState } from "react";
import { Package, Search, Plus, Filter, Eye, MapPin } from "lucide-react";
import { useListParcels, ListParcelsStatus, getListParcelsQueryKey, useCreateParcel } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { mockParcels } from "@/lib/mock-agency-data";

const STATUS_PARCEL: Record<string, { label: string; cls: string }> = {
  delivered:  { label: "Livré",         cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  transit:    { label: "En transit",    cls: "bg-blue-50 text-blue-700 border-blue-100" },
  pending:    { label: "En attente",    cls: "bg-amber-50 text-amber-700 border-amber-100" },
  issue:      { label: "Problème",      cls: "bg-red-50 text-red-700 border-red-100" },
};

export default function Parcels() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ListParcelsStatus | undefined>();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: parcels, isLoading } = useListParcels({ search, status });
  const createParcel = useCreateParcel();
  const parcelSource = Array.isArray(parcels) && parcels.length ? parcels : mockParcels;
  const parcelList = parcelSource.filter((parcel) => {
    const query = search.trim().toLowerCase();
    const matchesStatus = status ? parcel.status === status : true;
    const matchesSearch = query
      ? [parcel.trackingNumber, parcel.clientName, parcel.origin, parcel.destination]
          .some((value) => value.toLowerCase().includes(query))
      : true;

    return matchesStatus && matchesSearch;
  });

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createParcel.mutate({
      data: {
        clientName: formData.get("clientName") as string,
        origin: formData.get("origin") as string,
        destination: formData.get("destination") as string,
        weightKg: Number(formData.get("weightKg")),
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        queryClient.invalidateQueries({ queryKey: getListParcelsQueryKey() });
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm w-64 focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="w-4 h-4 text-slate-300"/>
          <input 
            className="outline-none bg-transparent flex-1 placeholder-slate-300 text-foreground text-sm" 
            placeholder="Numéro, client, destination…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
                <Plus className="w-4 h-4"/>Nouveau colis
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Créer un nouveau colis</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nom du client</label>
                  <Input name="clientName" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Origine</label>
                    <Input name="origin" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Destination</label>
                    <Input name="destination" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Poids (kg)</label>
                  <Input type="number" step="0.1" name="weightKg" required />
                </div>
                <Button type="submit" className="w-full" disabled={createParcel.isPending}>
                  {createParcel.isPending ? "Création..." : "Enregistrer"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button 
          onClick={() => setStatus(undefined)}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${!status ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}
        >
          Tous
        </button>
        {Object.entries(STATUS_PARCEL).map(([k, v]) => (
          <button 
            key={k}
            onClick={() => setStatus(k as ListParcelsStatus)}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${status === k ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/50">
            <tr>
              {["Numéro","Client","Trajet","Poids","Date","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading && Array.isArray(parcels) ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="px-5 py-4"><Skeleton className="h-6 w-full" /></td>
                </tr>
              ))
            ) : parcelList.length ? parcelList.map(p=>(
              <tr key={p.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs font-semibold text-primary">{p.trackingNumber}</td>
                <td className="px-5 py-3.5 font-semibold text-foreground">{p.clientName}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{p.origin} → {p.destination}</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{p.weightKg} kg</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{new Date(p.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_PARCEL[p.status]?.cls || 'bg-slate-50 text-slate-700'}`}>
                    {STATUS_PARCEL[p.status]?.label || p.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-primary">
                    <Eye className="w-4 h-4"/>
                  </Button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-slate-500">Aucun colis trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
