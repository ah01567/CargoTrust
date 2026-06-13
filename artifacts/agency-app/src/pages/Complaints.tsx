import { useState } from "react";
import { Search, Plus, MoreHorizontal } from "lucide-react";
import { useListComplaints, ListComplaintsStatus, getListComplaintsQueryKey, useCreateComplaint } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { mockComplaints } from "@/lib/mock-agency-data";

const STATUS_COMPLAINT: Record<string, { label: string; cls: string }> = {
  open:       { label: "Ouvert",      cls: "bg-red-50 text-red-700 border-red-100" },
  inProgress: { label: "En cours",    cls: "bg-blue-50 text-blue-700 border-blue-100" },
  closed:     { label: "Résolu",      cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
};

export default function Complaints() {
  const [status, setStatus] = useState<ListComplaintsStatus | undefined>();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: complaints, isLoading } = useListComplaints({ status });
  const createComplaint = useCreateComplaint();
  const complaintSource = Array.isArray(complaints) && complaints.length ? complaints : mockComplaints;
  const complaintList = status ? complaintSource.filter((complaint) => complaint.status === status) : complaintSource;

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createComplaint.mutate({
      data: {
        clientName: formData.get("clientName") as string,
        type: formData.get("type") as string,
        notes: formData.get("notes") as string || undefined,
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        queryClient.invalidateQueries({ queryKey: getListComplaintsQueryKey() });
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400 w-64 focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="w-4 h-4"/><input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-foreground text-sm" placeholder="Rechercher..."/>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
              <Plus className="w-4 h-4"/>Nouvelle réclamation
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ouvrir une réclamation</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom du client</label>
                <Input name="clientName" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type (ex: Colis endommagé)</label>
                <Input name="type" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <Input name="notes" />
              </div>
              <Button type="submit" className="w-full" disabled={createComplaint.isPending}>
                {createComplaint.isPending ? "Ouverture..." : "Ouvrir"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-wrap gap-2">
        <button 
          onClick={() => setStatus(undefined)}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${!status ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}
        >
          Toutes
        </button>
        {Object.entries(STATUS_COMPLAINT).map(([k, v]) => (
          <button 
            key={k}
            onClick={() => setStatus(k as ListComplaintsStatus)}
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
              {["ID","Client","Type","Date","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading && Array.isArray(complaints) ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="px-5 py-4"><Skeleton className="h-6 w-full" /></td>
                </tr>
              ))
            ) : complaintList.length ? complaintList.map(c=>(
              <tr key={c.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs font-semibold text-primary">REC-{c.id.toString().padStart(3,'0')}</td>
                <td className="px-5 py-3.5 font-semibold text-foreground">{c.clientName}</td>
                <td className="px-5 py-3.5 text-slate-600">{c.type}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{new Date(c.date).toLocaleDateString()}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_COMPLAINT[c.status]?.cls || 'bg-slate-50 text-slate-700'}`}>
                    {STATUS_COMPLAINT[c.status]?.label || c.status}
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
                <td colSpan={6} className="px-5 py-8 text-center text-slate-500">Aucune réclamation trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
