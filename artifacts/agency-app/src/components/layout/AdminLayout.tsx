import {
  AlertTriangle, BarChart3, Bell, Building2, ChevronDown, ChevronLeft, ChevronRight,
  CircleDollarSign, CreditCard, Globe2, LayoutDashboard, LogOut, Medal, Menu,
  MessageSquare, Package, Settings, ShieldCheck, Users, X,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";

const groups = [
  { label: "", icon: LayoutDashboard, items: [{ label: "Tableau de Bord", href: "/admin" }] },
  { label: "Agences", icon: Building2, items: [{ label: "Liste des Agences", href: "/admin/agences" }, { label: "Créer une Agence", href: "/admin/agences/creer" }] },
  { label: "Utilisateurs", icon: Users, items: [{ label: "Liste des Utilisateurs", href: "/admin/utilisateurs" }] },
  { label: "Abonnements", icon: CreditCard, items: [{ label: "Liste des Abonnements", href: "/admin/abonnements" }, { label: "Plans & Tarifs", href: "/admin/plans" }] },
  { label: "Paiements & Revenus", icon: CircleDollarSign, items: [{ label: "Liste des Paiements", href: "/admin/paiements" }, { label: "Factures", href: "/admin/factures" }, { label: "Analytiques Revenus", href: "/admin/revenus" }] },
  { label: "Colis", icon: Package, items: [{ label: "Tous les Colis", href: "/admin/colis" }] },
  { label: "Localisations", icon: Globe2, items: [{ label: "Pays", href: "/admin/pays" }, { label: "Villes", href: "/admin/villes" }, { label: "Routes & Destinations", href: "/admin/routes" }] },
  { label: "CargoShare Network", icon: MessageSquare, items: [{ label: "Capacités Publiées", href: "/admin/capacites" }, { label: "Collaborations", href: "/admin/collaborations" }, { label: "Messages B2B", href: "/admin/messages" }] },
  { label: "Réclamations", icon: AlertTriangle, items: [{ label: "Toutes les Réclamations", href: "/admin/reclamations" }] },
  { label: "Notifications", icon: Bell, items: [{ label: "Envoyer une Annonce", href: "/admin/annonces" }, { label: "Historique", href: "/admin/notifications" }] },
  { label: "Badges", icon: Medal, items: [{ label: "Gestion des Badges", href: "/admin/badges" }] },
  { label: "Analytiques Globales", icon: BarChart3, items: [{ label: "Croissance Plateforme", href: "/admin/croissance" }, { label: "Par Pays / Ville", href: "/admin/analytiques-locales" }, { label: "Trust Scores", href: "/admin/trust-scores" }] },
  { label: "Sécurité & Système", icon: ShieldCheck, items: [{ label: "Audit Logs", href: "/admin/audit" }, { label: "Rôles & Permissions", href: "/admin/roles" }, { label: "Paramètres Système", href: "/admin/parametres" }] },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return <div className="min-h-screen bg-[#F4F6F9] text-[#0B1E3D]">
    {mobileOpen && <button aria-label="Fermer la navigation" className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={() => setMobileOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#0B1E3D] text-white shadow-2xl transition-all duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "lg:w-[84px]" : "lg:w-[280px]"} w-[280px] lg:translate-x-0`}>
      <div className="flex h-18 items-center justify-between border-b border-white/10 px-5">
        <Link href="/admin" className="flex items-center gap-3 overflow-hidden"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9A84C] font-black text-[#0B1E3D]">CT</span>{!collapsed && <span className="text-xl font-black text-[#C9A84C]">CargoTrust</span>}</Link>
        <button onClick={() => setMobileOpen(false)} className="lg:hidden"><X className="h-5 w-5" /></button>
      </div>
      <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
        {groups.map((group) => {
          const Icon = group.icon;
          return <div key={group.label || "dashboard"}>
            {group.label && !collapsed && <p className="mb-1 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">{group.label}</p>}
            {group.items.map((item) => {
              const active = location === item.href || (item.href === "/admin/agences" && location.startsWith("/admin/agences/") && location !== "/admin/agences/creer");
              return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active ? "bg-[#C9A84C] text-[#0B1E3D]" : "text-slate-300 hover:bg-white/10 hover:text-white"}`} title={item.label}>
                <Icon className="h-4 w-4 shrink-0" />{!collapsed && <span>{item.label}</span>}
              </Link>;
            })}
          </div>;
        })}
      </nav>
      <button onClick={() => setCollapsed((value) => !value)} className="hidden h-12 items-center justify-center border-t border-white/10 text-slate-400 hover:text-white lg:flex">{collapsed ? <ChevronRight /> : <ChevronLeft />}</button>
    </aside>

    <div className={`transition-all duration-300 ${collapsed ? "lg:pl-[84px]" : "lg:pl-[280px]"}`}>
      <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-7">
        <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} className="rounded-lg border border-slate-200 p-2 lg:hidden"><Menu className="h-5 w-5" /></button><div><p className="text-sm font-black">Administration CargoTrust</p><p className="text-xs text-slate-400">Pilotage global de la plateforme</p></div></div>
        <div className="flex items-center gap-3">
          <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500"><Bell className="h-4 w-4" /><span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" /></button>
          <div className="hidden text-right sm:block"><p className="text-sm font-black">Amine El Mansouri</p><p className="text-xs text-slate-400">Super administrateur</p></div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1E3D] text-sm font-black text-[#C9A84C]">AM</span>
          <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
          <button onClick={() => setLocation("/login")} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:text-red-600" title="Déconnexion"><LogOut className="h-4 w-4" /></button>
        </div>
      </header>
      <main className="p-4 lg:p-7"><div className="mx-auto max-w-[1500px]">{children}</div></main>
    </div>
  </div>;
}
