import { useState } from "react";
import { Truck, Search, Plus, MapPin, Clock, Zap, CheckCircle2, MoreHorizontal } from "lucide-react";
import { useListTrips, getListTripsQueryKey, useCreateTrip } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { mockTrips } from "@/lib/mock-agency-data";

const TRIP_STATUS: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
  scheduled:  { label:"Planifié",   cls:"bg-blue-50 text-blue-700 border-blue-100",      icon:<Clock className="w-3 h-3"/> },
  inProgress: { label:"En cours",   cls:"bg-amber-50 text-amber-700 border-amber-100",   icon:<Zap className="w-3 h-3"/> },
  completed:  { label:"Terminé",    cls:"bg-emerald-50 text-emerald-700 border-emerald-100", icon:<CheckCircle2 className="w-3 h-3"/> },
};

export default function Trips() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: trips, isLoading } = useListTrips();
  const createTrip = useCreateTrip();
  const tripList = Array.isArray(trips) && trips.length ? trips : mockTrips;

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createTrip.mutate({
      data: {
        route: formData.get("route") as string,
        departureDate: formData.get("departureDate") as string,
        driverName: formData.get("driverName") as string,
        totalCapacityKg: Number(formData.get("totalCapacityKg")),
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        queryClient.invalidateQueries({ queryKey: getListTripsQueryKey() });
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400 w-64 focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="w-4 h-4"/><input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-foreground text-sm" placeholder="Rechercher un trajet…"/>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
              <Plus className="w-4 h-4"/>Nouveau trajet
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Créer un nouveau trajet</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Route (ex: Casablanca → Paris)</label>
                <Input name="route" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date de départ</label>
                  <Input type="date" name="departureDate" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Chauffeur</label>
                  <Input name="driverName" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Capacité Totale (kg)</label>
                <Input type="number" name="totalCapacityKg" required />
              </div>
              <Button type="submit" className="w-full" disabled={createTrip.isPending}>
                {createTrip.isPending ? "Création..." : "Enregistrer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/50">
            <tr>
              {["ID","Route","Date départ","Chauffeur","Capacité","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading && Array.isArray(trips) ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="px-5 py-4"><Skeleton className="h-6 w-full" /></td>
                </tr>
              ))
            ) : tripList.length ? tripList.map(t=>(
              <tr key={t.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs text-slate-400 font-medium">TR-{t.id.toString().padStart(4, '0')}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 font-semibold text-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0"/>
                    {t.route}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-500">{new Date(t.departureDate).toLocaleDateString()}</td>
                <td className="px-5 py-3.5 text-slate-500">{t.driverName}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-primary h-full rounded-full"
                        style={{width: `${Math.min(100, (t.usedCapacityKg / t.totalCapacityKg)*100)}%`}}/>
                    </div>
                    <span className="text-xs text-slate-400">{t.usedCapacityKg}/{t.totalCapacityKg} kg</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold border px-2.5 py-1 rounded-full ${TRIP_STATUS[t.status]?.cls || 'bg-slate-50 text-slate-700'}`}>
                    {TRIP_STATUS[t.status]?.icon}{TRIP_STATUS[t.status]?.label || t.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-slate-500">
                    <MoreHorizontal className="w-4 h-4"/>
                  </Button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-slate-500">Aucun trajet trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
