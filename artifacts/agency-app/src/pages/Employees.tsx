import { useState } from "react";
import { Search, Plus, Mail, MoreHorizontal } from "lucide-react";
import { useListEmployees, getListEmployeesQueryKey, useCreateEmployee } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQueryClient } from "@tanstack/react-query";
import { mockEmployees } from "@/lib/mock-agency-data";

export default function Employees() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [role, setRole] = useState("Agency owner");
  const queryClient = useQueryClient();

  const { data: employees, isLoading } = useListEmployees();
  const createEmployee = useCreateEmployee();
  const employeeList = Array.isArray(employees) && employees.length ? employees : mockEmployees;

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createEmployee.mutate({
      data: {
        name: formData.get("name") as string,
        role,
        email: formData.get("email") as string,
      }
    }, {
      onSuccess: () => {
        setIsCreateOpen(false);
        setRole("Agency owner");
        queryClient.invalidateQueries({ queryKey: getListEmployeesQueryKey() });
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
            placeholder="Rechercher un employé…"
          />
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
              <Plus className="w-4 h-4"/>Ajouter un employé
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ajouter un employé</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom complet</label>
                <Input name="name" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rôle</label>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger className="h-10 rounded-xl border-slate-200 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Agency owner">Agency owner</SelectItem>
                    <SelectItem value="Chauffeur">Chauffeur</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input name="email" type="email" required />
              </div>
              <Button type="submit" className="w-full" disabled={createEmployee.isPending}>
                {createEmployee.isPending ? "Ajout..." : "Enregistrer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/50">
            <tr>
              {["Employé","Rôle","Email","Date d'arrivée","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading && Array.isArray(employees) ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="px-5 py-4"><Skeleton className="h-10 w-full" /></td>
                </tr>
              ))
            ) : employeeList.length ? employeeList.map((emp)=>(
              <tr key={emp.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {emp.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}
                    </div>
                    <span className="font-semibold text-foreground">{emp.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-600">{emp.role}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">
                  <div className="flex items-center gap-1"><Mail className="w-3 h-3"/>{emp.email}</div>
                </td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{new Date(emp.sinceDate).toLocaleDateString()}</td>
                <td className="px-5 py-3.5">
                  {emp.status === 'active' ? (
                    <span className="text-xs font-semibold border px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border-emerald-100">Actif</span>
                  ) : (
                    <span className="text-xs font-semibold border px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-700 border-slate-200">Inactif</span>
                  )}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-slate-500">
                    <MoreHorizontal className="w-4 h-4"/>
                  </Button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-slate-500">Aucun employé trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
