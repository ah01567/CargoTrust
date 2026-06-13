import { useLocation } from "wouter";
import { LogOut, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chauffeurName } from "@/lib/mock-chauffeur-data";

export default function ChauffeurProfile() {
  const [, setLocation] = useLocation();
  const email = window.localStorage.getItem("cargotrust_chauffeur_email") ?? "chauffeur@chauffeur.com";

  function logout() {
    window.localStorage.removeItem("cargotrust_chauffeur_auth");
    window.localStorage.removeItem("cargotrust_chauffeur_email");
    setLocation("/login");
  }

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-black md:text-3xl">Profil</h1>
        <p className="mt-1 text-sm font-medium text-slate-400">Informations chauffeur.</p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(320px,0.45fr)] lg:items-start">
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-dashboard">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-white">MR</span>
          <div>
            <h2 className="font-black">{chauffeurName}</h2>
            <p className="text-sm font-medium text-slate-400">Chauffeur international</p>
          </div>
        </div>
        <div className="mt-5 space-y-3">
          <Info icon={<User className="h-4 w-4" />} label="Rôle" value="Chauffeur" />
          <Info icon={<Mail className="h-4 w-4" />} label="Email" value={email} />
        </div>
      </section>

      <Button onClick={logout} variant="outline" className="h-11 w-full rounded-xl border-red-100 bg-red-50 font-black text-red-600 hover:bg-red-100 hover:text-red-700">
        <LogOut className="mr-2 h-4 w-4" />
        Déconnexion
      </Button>
      </div>
    </div>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
      <span className="text-primary">{icon}</span>
      <div>
        <div className="text-xs font-bold text-slate-400">{label}</div>
        <div className="text-sm font-black">{value}</div>
      </div>
    </div>
  );
}
