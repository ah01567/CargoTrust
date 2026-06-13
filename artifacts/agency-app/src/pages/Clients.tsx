import { useState } from "react";
import { Search, Plus, MapPin, Clock, Phone, MoreHorizontal } from "lucide-react";
import { useListClients, getListClientsQueryKey, useCreateClient } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { mockClients } from "@/lib/mock-agency-data";

export default function Clients() {
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: clients, isLoading } = useListClients({ search });
  const createClient = useCreateClient();
  const clientSource = Array.isArray(clients) && clients.length ? clients : mockClients;
  const clientList = clientSource.filter((client) => {
    const query = search.trim().toLowerCase();
    return query
      ? [client.name, client.city, client.phone, client.email ?? ""].some((value) => value.toLowerCase().includes(query))
      : true;
  });

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createClient.mutate({
      data: {
        name: formData.get("name") as string,
        city: formData.get("city") as string,
        phone: formData.get("phone") as string,
        email: formData.get("email") as string || undefined,
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        queryClient.invalidateQueries({ queryKey: getListClientsQueryKey() });
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="w-4 h-4 text-slate-300"/>
          <input 
            className="outline-none bg-transparent flex-1 placeholder-slate-300 text-foreground text-sm" 
            placeholder="Nom, ville, téléphone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
              <Plus className="w-4 h-4"/>Nouveau client
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ajouter un client</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom complet</label>
                <Input name="name" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Ville</label>
                <Input name="city" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Téléphone</label>
                  <Input name="phone" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input name="email" type="email" />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={createClient.isPending}>
                {createClient.isPending ? "Ajout..." : "Enregistrer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {isLoading && Array.isArray(clients) ? (
          Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)
        ) : clientList.length ? clientList.map((c)=>(
          <div key={c.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white font-bold text-sm">
                  {c.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm">{c.name}</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3"/>{c.city}</div>
                </div>
              </div>
              <button className="text-slate-200 hover:text-slate-400 transition-colors opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="w-4 h-4"/>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 rounded-xl p-3">
                <div className="text-slate-400 mb-0.5">Colis envoyés</div>
                <div className="font-bold text-foreground text-sm">{c.totalParcels}</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <div className="text-slate-400 mb-0.5">Dépensé</div>
                <div className="font-bold text-foreground text-sm">{c.totalSpentDh.toLocaleString()} DH</div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3"/>
                {c.lastSeenAt ? new Date(c.lastSeenAt).toLocaleDateString() : "Jamais"}
              </span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3"/>{c.phone}</span>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-12 text-center text-slate-500">Aucun client trouvé</div>
        )}
      </div>
    </div>
  );
}
