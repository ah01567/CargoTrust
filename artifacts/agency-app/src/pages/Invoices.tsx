import { useState } from "react";
import { Search, Plus, MoreHorizontal } from "lucide-react";
import { useListInvoices, ListInvoicesStatus, getListInvoicesQueryKey, useCreateInvoice } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { mockInvoices } from "@/lib/mock-agency-data";

const STATUS_INVOICE: Record<string, { label: string; cls: string }> = {
  paid:     { label: "Payé",      cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  pending:  { label: "En attente",cls: "bg-amber-50 text-amber-700 border-amber-100" },
  overdue:  { label: "En retard", cls: "bg-red-50 text-red-700 border-red-100" },
};

export default function Invoices() {
  const [status, setStatus] = useState<ListInvoicesStatus | undefined>();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: invoices, isLoading } = useListInvoices({ status });
  const createInvoice = useCreateInvoice();
  const invoiceSource = Array.isArray(invoices) && invoices.length ? invoices : mockInvoices;
  const invoiceList = status ? invoiceSource.filter((invoice) => invoice.status === status) : invoiceSource;

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createInvoice.mutate({
      data: {
        clientName: formData.get("clientName") as string,
        amountDh: Number(formData.get("amountDh")),
        dueDate: formData.get("dueDate") as string,
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        queryClient.invalidateQueries({ queryKey: getListInvoicesQueryKey() });
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400 w-64 focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="w-4 h-4"/><input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-foreground text-sm" placeholder="Rechercher une facture…"/>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
              <Plus className="w-4 h-4"/>Nouvelle facture
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Créer une facture</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom du client</label>
                <Input name="clientName" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Montant (DH)</label>
                <Input type="number" step="0.01" name="amountDh" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Date d'échéance</label>
                <Input type="date" name="dueDate" required />
              </div>
              <Button type="submit" className="w-full" disabled={createInvoice.isPending}>
                {createInvoice.isPending ? "Création..." : "Enregistrer"}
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
        {Object.entries(STATUS_INVOICE).map(([k, v]) => (
          <button 
            key={k}
            onClick={() => setStatus(k as ListInvoicesStatus)}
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
              {["Numéro","Client","Date émission","Échéance","Montant","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading && Array.isArray(invoices) ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="px-5 py-4"><Skeleton className="h-6 w-full" /></td>
                </tr>
              ))
            ) : invoiceList.length ? invoiceList.map(inv=>(
              <tr key={inv.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs font-semibold text-primary">{inv.invoiceNumber}</td>
                <td className="px-5 py-3.5 font-semibold text-foreground">{inv.clientName}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{new Date(inv.issuedAt).toLocaleDateString()}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{new Date(inv.dueDate).toLocaleDateString()}</td>
                <td className="px-5 py-3.5 font-semibold text-foreground">{inv.amountDh.toLocaleString()} DH</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_INVOICE[inv.status]?.cls || 'bg-slate-50 text-slate-700'}`}>
                    {STATUS_INVOICE[inv.status]?.label || inv.status}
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
                <td colSpan={7} className="px-5 py-8 text-center text-slate-500">Aucune facture trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
