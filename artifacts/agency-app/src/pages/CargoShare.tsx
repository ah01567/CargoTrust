import { Share2, Plus, Star, MapPin, Building2, CheckCircle2 } from "lucide-react";
import { useListCargoSharePartners, useListMyCargoListings, getListMyCargoListingsQueryKey, useCreateCargoListing } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { mockCargoListings, mockCargoPartners } from "@/lib/mock-agency-data";

export default function CargoShare() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: partners, isLoading: partnersLoading } = useListCargoSharePartners();
  const { data: listings, isLoading: listingsLoading } = useListMyCargoListings();
  const createListing = useCreateCargoListing();
  const partnerList = Array.isArray(partners) && partners.length ? partners : mockCargoPartners;
  const listingList = Array.isArray(listings) && listings.length ? listings : mockCargoListings;

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createListing.mutate({
      data: {
        route: formData.get("route") as string,
        departureDate: formData.get("departureDate") as string,
        availableCapacityKg: Number(formData.get("availableCapacityKg")),
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        queryClient.invalidateQueries({ queryKey: getListMyCargoListingsQueryKey() });
      }
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
            <Share2 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">CargoShare Network</h1>
            <p className="text-sm text-slate-500">Partagez votre capacité excédentaire ou trouvez des partenaires fiables.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Agences Partenaires</h2>
            {partnersLoading && Array.isArray(partners) ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)
            ) : partnerList.map(p => (
              <div key={p.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex gap-4">
                <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-slate-300" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-foreground">{p.name}</h3>
                        {p.verified && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        {p.city} · Dest: {p.destinations}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-lg text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {p.rating}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-slate-400">Capacité dispo: </span>
                      <span className="font-bold text-foreground">{p.availableCapacityKg} kg</span>
                    </div>
                    <Button variant="outline" size="sm" className="h-8 text-xs font-bold border-primary/20 text-primary hover:bg-primary/5">
                      Contacter
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Mes Offres</h2>
              <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogTrigger asChild>
                  <Button size="icon" className="h-8 w-8 rounded-lg bg-primary text-white hover:bg-primary/90">
                    <Plus className="w-4 h-4"/>
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Publier une offre de capacité</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleCreate} className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Route</label>
                      <Input name="route" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Date de départ</label>
                      <Input type="date" name="departureDate" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Capacité disponible (kg)</label>
                      <Input type="number" name="availableCapacityKg" required />
                    </div>
                    <Button type="submit" className="w-full" disabled={createListing.isPending}>
                      {createListing.isPending ? "Publication..." : "Publier"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {listingsLoading && Array.isArray(listings) ? (
              <Skeleton className="h-32 rounded-2xl" />
            ) : listingList.length ? listingList.map(l => (
              <div key={l.id} className="bg-slate-900 rounded-2xl p-5 text-white shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${l.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300'}`}>
                    {l.status === 'active' ? 'Actif' : 'Inactif'}
                  </span>
                  <span className="text-xs text-white/50">{l.requestCount} demandes</span>
                </div>
                <div className="font-bold">{l.route}</div>
                <div className="text-sm text-white/60 mt-1">{new Date(l.departureDate).toLocaleDateString()}</div>
                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/50">Dispo</span>
                  <span className="text-sm font-bold text-primary">{l.availableCapacityKg} kg</span>
                </div>
              </div>
            )) : (
              <div className="bg-white border border-slate-100 border-dashed rounded-2xl p-6 text-center">
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Share2 className="w-5 h-5 text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">Aucune offre publiée</p>
                <p className="text-xs text-slate-400">Proposez votre capacité excédentaire au réseau.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
