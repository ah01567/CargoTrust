import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Truck, Package, Users, CreditCard,
  UserCog, MessageSquare, Share2, Building2, Bell,
  ChevronDown, ArrowUpRight, ArrowRight, Search,
  Plus, Filter, MoreHorizontal, CheckCircle2, Clock,
  AlertCircle, XCircle, TrendingUp, TrendingDown,
  MapPin, Calendar, Star, BarChart3, Settings,
  LogOut, Shield, FileText, Eye, ChevronRight,
  PackageCheck, Zap, Globe, Phone, Mail,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────
type Page =
  | "dashboard" | "trips" | "parcels" | "clients"
  | "invoices" | "employees" | "complaints" | "cargoShare";

// ── Color helpers ──────────────────────────────────────────────
const STATUS_PARCEL: Record<string, { label: string; cls: string }> = {
  delivered:  { label: "Livré",         cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  transit:    { label: "En transit",    cls: "bg-blue-50 text-blue-700 border-blue-100" },
  pending:    { label: "En attente",    cls: "bg-amber-50 text-amber-700 border-amber-100" },
  issue:      { label: "Problème",      cls: "bg-red-50 text-red-700 border-red-100" },
};

const STATUS_INVOICE: Record<string, { label: string; cls: string }> = {
  paid:     { label: "Payé",      cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  pending:  { label: "En attente",cls: "bg-amber-50 text-amber-700 border-amber-100" },
  overdue:  { label: "En retard", cls: "bg-red-50 text-red-700 border-red-100" },
};

const STATUS_COMPLAINT: Record<string, { label: string; cls: string }> = {
  open:       { label: "Ouvert",      cls: "bg-red-50 text-red-700 border-red-100" },
  inProgress: { label: "En cours",    cls: "bg-blue-50 text-blue-700 border-blue-100" },
  closed:     { label: "Résolu",      cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
};

// ── Mock data ──────────────────────────────────────────────────
const PARCELS = [
  { id:"CT-2026-58392", client:"Karim Benmoussa",  from:"Casablanca",   to:"Paris",     weight:"12 kg", status:"transit",   date:"13 mai" },
  { id:"CT-2026-58391", client:"Fatima El Fassi",  from:"Tanger",       to:"Madrid",    weight:"4 kg",  status:"delivered", date:"12 mai" },
  { id:"CT-2026-58390", client:"Omar Chraibi",     from:"Rabat",        to:"Bruxelles", weight:"8 kg",  status:"pending",   date:"11 mai" },
  { id:"CT-2026-58389", client:"Nadia Lazrak",     from:"Casablanca",   to:"Paris",     weight:"21 kg", status:"delivered", date:"10 mai" },
  { id:"CT-2026-58388", client:"Youssef Tazi",     from:"Marrakech",    to:"Amsterdam", weight:"6 kg",  status:"issue",     date:"10 mai" },
  { id:"CT-2026-58387", client:"Salma Ouali",      from:"Casablanca",   to:"Lyon",      weight:"15 kg", status:"transit",   date:"09 mai" },
  { id:"CT-2026-58386", client:"Ahmed Benali",     from:"Fès",          to:"Barcelone", weight:"3 kg",  status:"delivered", date:"09 mai" },
];

const TRIPS = [
  { id:"TR-2026-042", route:"Casablanca → Paris",    date:"15 mai 2026", driver:"Mohamed Razi",   capacity:"3/5 t", status:"scheduled" },
  { id:"TR-2026-041", route:"Tanger → Madrid",       date:"14 mai 2026", driver:"Hassan Laarbi",  capacity:"1.5/3 t", status:"inProgress" },
  { id:"TR-2026-040", route:"Rabat → Bruxelles",     date:"12 mai 2026", driver:"Ali Ouchen",     capacity:"4/5 t", status:"completed" },
  { id:"TR-2026-039", route:"Casablanca → Amsterdam",date:"10 mai 2026", driver:"Driss Karimi",   capacity:"2/4 t", status:"completed" },
  { id:"TR-2026-038", route:"Marrakech → Barcelone", date:"17 mai 2026", driver:"Rachid Temmar",  capacity:"0/5 t", status:"scheduled" },
];

const CLIENTS = [
  { id:"CL-001", name:"Karim Benmoussa",  city:"Casablanca", phone:"+212 6 22 xx xx", parcels:14, spent:"12 400 DH", lastSeen:"Aujourd'hui" },
  { id:"CL-002", name:"Fatima El Fassi",  city:"Tanger",     phone:"+212 6 33 xx xx", parcels:7,  spent:"5 200 DH",  lastSeen:"Hier" },
  { id:"CL-003", name:"Omar Chraibi",     city:"Rabat",      phone:"+212 6 11 xx xx", parcels:22, spent:"19 800 DH", lastSeen:"12 mai" },
  { id:"CL-004", name:"Nadia Lazrak",     city:"Casablanca", phone:"+212 6 55 xx xx", parcels:5,  spent:"3 100 DH",  lastSeen:"10 mai" },
  { id:"CL-005", name:"Youssef Tazi",     city:"Marrakech",  phone:"+212 6 77 xx xx", parcels:9,  spent:"8 700 DH",  lastSeen:"10 mai" },
  { id:"CL-006", name:"Amina Soussi",     city:"Fès",        phone:"+212 6 44 xx xx", parcels:3,  spent:"2 400 DH",  lastSeen:"08 mai" },
];

const INVOICES = [
  { id:"FAC-2026-038", client:"Karim Benmoussa",  amount:"1 840 DH", date:"13 mai",  due:"20 mai", status:"pending" },
  { id:"FAC-2026-037", client:"Omar Chraibi",     amount:"3 200 DH", date:"11 mai",  due:"18 mai", status:"paid"    },
  { id:"FAC-2026-036", client:"Fatima El Fassi",  amount:"720 DH",   date:"12 mai",  due:"19 mai", status:"paid"    },
  { id:"FAC-2026-035", client:"Youssef Tazi",     amount:"560 DH",   date:"08 mai",  due:"15 mai", status:"overdue" },
  { id:"FAC-2026-034", client:"Nadia Lazrak",     amount:"2 100 DH", date:"05 mai",  due:"12 mai", status:"paid"    },
  { id:"FAC-2026-033", client:"Amina Soussi",     amount:"480 DH",   date:"03 mai",  due:"10 mai", status:"overdue" },
];

const EMPLOYEES = [
  { id:"EMP-001", name:"Yousra Benali",    role:"Manager",        email:"yousra@agency.ma",  status:"active",   since:"Jan 2024" },
  { id:"EMP-002", name:"Khalid Rami",      role:"Réception",      email:"khalid@agency.ma",  status:"active",   since:"Mar 2024" },
  { id:"EMP-003", name:"Sara Mansouri",    role:"Chauffeur",      email:"sara@agency.ma",    status:"active",   since:"Jun 2024" },
  { id:"EMP-004", name:"Tarik Ouali",      role:"Chauffeur",      email:"tarik@agency.ma",   status:"active",   since:"Feb 2025" },
  { id:"EMP-005", name:"Hind Berrada",     role:"Comptabilité",   email:"hind@agency.ma",    status:"inactive", since:"Nov 2023" },
];

const COMPLAINTS = [
  { id:"REC-038", client:"Karim Benmoussa",  type:"Colis endommagé",    date:"12 mai", status:"open"       },
  { id:"REC-037", client:"Youssef Tazi",     type:"Retard de livraison", date:"10 mai", status:"inProgress" },
  { id:"REC-036", client:"Amina Soussi",     type:"Colis manquant",     date:"08 mai", status:"inProgress" },
  { id:"REC-035", client:"Omar Chraibi",     type:"Facturation erronée", date:"05 mai", status:"closed"     },
  { id:"REC-034", client:"Nadia Lazrak",     type:"Retard de livraison", date:"03 mai", status:"closed"     },
];

const CARGO_PARTNERS = [
  { name:"Atlas Express",       city:"Tanger", dest:"Espagne · France", cap:"2.5 t",  rating:4.8, badge:"Vérifié" },
  { name:"MedTransport SARL",   city:"Rabat",  dest:"Belgique · NL",    cap:"4 t",    rating:4.7, badge:"Vérifié" },
  { name:"SudLogistique",       city:"Marrakech",dest:"Espagne",         cap:"1.5 t",  rating:4.5, badge:"Nouveau" },
];

// ─── Stat card ────────────────────────────────────────────────
function StatCard({ title, value, sub, icon, trend, color = "orange" }: {
  title: string; value: string; sub: string;
  icon: React.ReactNode; trend?: "up" | "down"; color?: "orange" | "blue" | "green" | "purple";
}) {
  const colors = {
    orange: "bg-[#e8820c]/10 text-[#e8820c]",
    blue:   "bg-blue-50 text-blue-600",
    green:  "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  };
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>{icon}</div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trend==="up" ? "text-emerald-600" : "text-red-500"}`}>
            {trend==="up" ? <TrendingUp className="w-3 h-3"/> : <TrendingDown className="w-3 h-3"/>}
            {trend==="up" ? "+12%" : "-3%"}
          </div>
        )}
      </div>
      <div className="text-2xl font-extrabold text-[#0f2040]">{value}</div>
      <div className="text-sm font-medium text-[#0f2040] mt-0.5">{title}</div>
      <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
    </div>
  );
}

// ─── Page: Dashboard ─────────────────────────────────────────
function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Colis actifs"         value="247"        sub="12 livrés aujourd'hui" icon={<Package className="w-5 h-5"/>}  trend="up"   color="orange" />
        <StatCard title="Trajets ce mois"      value="12"         sub="3 en cours"            icon={<Truck className="w-5 h-5"/>}    trend="up"   color="blue"   />
        <StatCard title="Revenus (mai)"        value="84 500 DH"  sub="vs 75 200 DH (avril)"  icon={<TrendingUp className="w-5 h-5"/>} trend="up" color="green"  />
        <StatCard title="Satisfaction client"  value="4.8 / 5"    sub="Sur 142 avis"          icon={<Star className="w-5 h-5"/>}              color="purple" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Recent parcels */}
        <div className="xl:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
            <h2 className="font-bold text-[#0f2040]">Derniers colis</h2>
            <button className="text-xs text-[#e8820c] font-semibold flex items-center gap-1 hover:underline">
              Voir tout <ChevronRight className="w-3.5 h-3.5"/>
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {PARCELS.slice(0,5).map(p => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors">
                <div className="w-8 h-8 bg-[#e8820c]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-4 h-4 text-[#e8820c]"/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[#0f2040] truncate">{p.id}</div>
                  <div className="text-xs text-slate-400 truncate">{p.client} · {p.from} → {p.to}</div>
                </div>
                <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_PARCEL[p.status].cls}`}>
                  {STATUS_PARCEL[p.status].label}
                </span>
                <span className="text-xs text-slate-300 ml-1 hidden sm:block">{p.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick activity panel */}
        <div className="space-y-4">
          {/* Next trip */}
          <div className="bg-gradient-to-br from-[#0f2040] to-[#1e3a5f] rounded-2xl p-5 text-white shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Truck className="w-4 h-4 text-[#e8820c]"/>
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">Prochain trajet</span>
            </div>
            <div className="font-bold text-lg">Casablanca → Paris</div>
            <div className="text-white/60 text-sm mt-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5"/>15 mai 2026
            </div>
            <div className="text-white/60 text-sm mt-0.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5"/>Mohamed Razi
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
              <span className="text-xs text-white/50">Capacité utilisée</span>
              <span className="text-sm font-bold text-[#e8820c]">3 / 5 t</span>
            </div>
            <div className="mt-2 bg-white/10 rounded-full h-2">
              <div className="bg-[#e8820c] h-2 rounded-full" style={{width:"60%"}}/>
            </div>
          </div>

          {/* Complaints alert */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-[#0f2040]">Réclamations ouvertes</span>
              <span className="text-xs bg-red-50 text-red-600 border border-red-100 font-bold px-2 py-0.5 rounded-full">2</span>
            </div>
            {COMPLAINTS.filter(c=>c.status!=="closed").slice(0,2).map(c=>(
              <div key={c.id} className="flex items-center gap-2.5 py-2 border-b border-slate-50 last:border-0">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0"/>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[#0f2040] truncate">{c.type}</div>
                  <div className="text-xs text-slate-400">{c.client}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CargoShare opportunity */}
          <div className="bg-[#e8820c]/5 border border-[#e8820c]/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Share2 className="w-4 h-4 text-[#e8820c]"/>
              <span className="text-sm font-bold text-[#e8820c]">CargoShare</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              3 agences partenaires ont de la capacité disponible vers Paris ce mois.
            </p>
            <button className="mt-3 text-xs font-bold text-[#e8820c] hover:underline flex items-center gap-1">
              Voir les offres <ArrowRight className="w-3 h-3"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page: Trips ──────────────────────────────────────────────
function Trips() {
  const tripStatus: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
    scheduled:  { label:"Planifié",   cls:"bg-blue-50 text-blue-700 border-blue-100",      icon:<Clock className="w-3 h-3"/>       },
    inProgress: { label:"En cours",   cls:"bg-amber-50 text-amber-700 border-amber-100",   icon:<Zap className="w-3 h-3"/>         },
    completed:  { label:"Terminé",    cls:"bg-emerald-50 text-emerald-700 border-emerald-100", icon:<CheckCircle2 className="w-3 h-3"/> },
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400 w-64">
          <Search className="w-4 h-4"/><input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-[#0f2040] text-sm" placeholder="Rechercher un trajet…"/>
        </div>
        <button className="bg-[#e8820c] text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#d4720a] transition-colors shadow-sm">
          <Plus className="w-4 h-4"/>Nouveau trajet
        </button>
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
            {TRIPS.map(t=>(
              <tr key={t.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs text-slate-400 font-medium">{t.id}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 font-semibold text-[#0f2040]">
                    <MapPin className="w-3.5 h-3.5 text-[#e8820c] flex-shrink-0"/>
                    {t.route}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-500">{t.date}</td>
                <td className="px-5 py-3.5 text-slate-500">{t.driver}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-100 rounded-full h-1.5">
                      <div className="bg-[#e8820c] h-1.5 rounded-full"
                        style={{width: `${(parseFloat(t.capacity.split("/")[0]) / parseFloat(t.capacity.split("/")[1].replace(" t","")))*100}%`}}/>
                    </div>
                    <span className="text-xs text-slate-400">{t.capacity}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold border px-2.5 py-1 rounded-full ${tripStatus[t.status].cls}`}>
                    {tripStatus[t.status].icon}{tripStatus[t.status].label}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="text-slate-300 hover:text-slate-500 transition-colors"><MoreHorizontal className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page: Parcels ────────────────────────────────────────────
function Parcels() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm w-64">
          <Search className="w-4 h-4 text-slate-300"/>
          <input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-[#0f2040] text-sm" placeholder="Numéro, client, destination…"/>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 border border-slate-200 bg-white text-slate-500 text-sm px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4"/>Filtrer
          </button>
          <button className="bg-[#e8820c] text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#d4720a] transition-colors shadow-sm">
            <Plus className="w-4 h-4"/>Nouveau colis
          </button>
        </div>
      </div>

      {/* Summary chips */}
      <div className="flex flex-wrap gap-2">
        {[
          { label:"Tous", count:247, active:true },
          { label:"En transit", count:84 },
          { label:"En attente", count:32 },
          { label:"Livrés", count:118 },
          { label:"Problème", count:13 },
        ].map(c=>(
          <button key={c.label} className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${c.active ? "bg-[#0f2040] text-white border-[#0f2040]" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}>
            {c.label}<span className={`${c.active ? "bg-white/20" : "bg-slate-100"} rounded-full px-1.5 py-0.5`}>{c.count}</span>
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
            {PARCELS.map(p=>(
              <tr key={p.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#e8820c]">{p.id}</td>
                <td className="px-5 py-3.5 font-semibold text-[#0f2040]">{p.client}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{p.from} → {p.to}</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{p.weight}</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{p.date}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_PARCEL[p.status].cls}`}>
                    {STATUS_PARCEL[p.status].label}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="text-slate-300 hover:text-[#e8820c] transition-colors"><Eye className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page: Clients ────────────────────────────────────────────
function Clients() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 w-64">
          <Search className="w-4 h-4 text-slate-300"/>
          <input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-[#0f2040] text-sm" placeholder="Nom, ville, téléphone…"/>
        </div>
        <button className="bg-[#e8820c] text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#d4720a] transition-colors shadow-sm">
          <Plus className="w-4 h-4"/>Nouveau client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {CLIENTS.map((c,i)=>(
          <motion.div key={c.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}}
            className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#e8820c]/30 transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0f2040] to-[#1e3a5f] flex items-center justify-center text-white font-bold text-sm">
                  {c.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                </div>
                <div>
                  <div className="font-bold text-[#0f2040] text-sm">{c.name}</div>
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
                <div className="font-bold text-[#0f2040]">{c.parcels}</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <div className="text-slate-400 mb-0.5">Dépensé</div>
                <div className="font-bold text-[#0f2040]">{c.spent}</div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>{c.lastSeen}</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3"/>{c.phone}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Page: Invoices ───────────────────────────────────────────
function Invoices() {
  const total    = INVOICES.reduce((s,i)=>s+parseFloat(i.amount.replace(/[^0-9]/g,"")),0);
  const pending  = INVOICES.filter(i=>i.status==="pending").reduce((s,i)=>s+parseFloat(i.amount.replace(/[^0-9]/g,"")),0);
  const overdue  = INVOICES.filter(i=>i.status==="overdue").reduce((s,i)=>s+parseFloat(i.amount.replace(/[^0-9]/g,"")),0);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="text-xs text-slate-400 mb-1">Total facturé (mai)</div>
          <div className="text-2xl font-extrabold text-[#0f2040]">{total.toLocaleString()} DH</div>
          <div className="text-xs text-emerald-600 mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3"/>+18% vs avril</div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="text-xs text-slate-400 mb-1">En attente</div>
          <div className="text-2xl font-extrabold text-amber-600">{pending.toLocaleString()} DH</div>
          <div className="text-xs text-slate-400 mt-1">1 facture</div>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 shadow-sm">
          <div className="text-xs text-red-400 mb-1">En retard</div>
          <div className="text-2xl font-extrabold text-red-600">{overdue.toLocaleString()} DH</div>
          <div className="text-xs text-red-400 mt-1">2 factures · Relance auto</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 w-64">
          <Search className="w-4 h-4 text-slate-300"/>
          <input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-[#0f2040] text-sm" placeholder="Client, numéro…"/>
        </div>
        <button className="bg-[#e8820c] text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#d4720a] transition-colors shadow-sm">
          <Plus className="w-4 h-4"/>Nouvelle facture
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/50">
            <tr>
              {["Facture","Client","Montant","Émise le","Échéance","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {INVOICES.map(inv=>(
              <tr key={inv.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#e8820c]">{inv.id}</td>
                <td className="px-5 py-3.5 font-semibold text-[#0f2040]">{inv.client}</td>
                <td className="px-5 py-3.5 font-bold text-[#0f2040]">{inv.amount}</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{inv.date}</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{inv.due}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_INVOICE[inv.status].cls}`}>
                    {STATUS_INVOICE[inv.status].label}
                  </span>
                </td>
                <td className="px-5 py-3.5 flex items-center gap-1.5">
                  <button className="text-slate-300 hover:text-[#e8820c] transition-colors"><Eye className="w-4 h-4"/></button>
                  <button className="text-slate-300 hover:text-slate-500 transition-colors"><MoreHorizontal className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page: Employees ─────────────────────────────────────────
function Employees() {
  const roleColor: Record<string,string> = {
    "Manager":"bg-purple-50 text-purple-700 border-purple-100",
    "Réception":"bg-blue-50 text-blue-700 border-blue-100",
    "Chauffeur":"bg-amber-50 text-amber-700 border-amber-100",
    "Comptabilité":"bg-green-50 text-green-700 border-green-100",
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 w-64">
          <Search className="w-4 h-4 text-slate-300"/>
          <input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-[#0f2040] text-sm" placeholder="Nom, rôle, email…"/>
        </div>
        <button className="bg-[#e8820c] text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#d4720a] transition-colors shadow-sm">
          <Plus className="w-4 h-4"/>Ajouter un employé
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/50">
            <tr>
              {["Employé","Rôle","Email","Membre depuis","Statut",""].map(h=>(
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {EMPLOYEES.map(e=>(
              <tr key={e.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0f2040] to-[#1e3a5f] flex items-center justify-center text-white text-xs font-bold">
                      {e.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                    </div>
                    <span className="font-semibold text-[#0f2040]">{e.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${roleColor[e.role] ?? "bg-slate-50 text-slate-500 border-slate-100"}`}>
                    {e.role}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{e.email}</td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{e.since}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${e.status==="active" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-slate-50 text-slate-400 border-slate-100"}`}>
                    {e.status==="active" ? "Actif" : "Inactif"}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="text-slate-300 hover:text-slate-500 transition-colors"><MoreHorizontal className="w-4 h-4"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page: Complaints ─────────────────────────────────────────
function Complaints() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:"Ouvertes",    count:2, cls:"text-red-600",     bg:"bg-red-50 border-red-100"     },
          { label:"En cours",    count:2, cls:"text-blue-600",    bg:"bg-blue-50 border-blue-100"   },
          { label:"Résolues",    count:2, cls:"text-emerald-600", bg:"bg-emerald-50 border-emerald-100" },
        ].map(s=>(
          <div key={s.label} className={`${s.bg} border rounded-2xl p-5`}>
            <div className={`text-3xl font-extrabold ${s.cls}`}>{s.count}</div>
            <div className="text-sm text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 w-64">
          <Search className="w-4 h-4 text-slate-300"/>
          <input className="outline-none bg-transparent flex-1 placeholder-slate-300 text-[#0f2040] text-sm" placeholder="Client, type de réclamation…"/>
        </div>
        <button className="bg-[#e8820c] text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#d4720a] transition-colors shadow-sm">
          <Plus className="w-4 h-4"/>Nouvelle réclamation
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm divide-y divide-slate-50">
        {COMPLAINTS.map(c=>(
          <div key={c.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/40 transition-colors">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${c.status==="open" ? "bg-red-50" : c.status==="inProgress" ? "bg-blue-50" : "bg-emerald-50"}`}>
              {c.status==="open"       && <AlertCircle className="w-4 h-4 text-red-500"/>}
              {c.status==="inProgress" && <Clock       className="w-4 h-4 text-blue-500"/>}
              {c.status==="closed"     && <CheckCircle2 className="w-4 h-4 text-emerald-500"/>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-semibold text-[#0f2040] text-sm">{c.type}</span>
                <span className="text-xs font-mono text-slate-300">{c.id}</span>
              </div>
              <div className="text-xs text-slate-400">{c.client} · {c.date}</div>
            </div>
            <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_COMPLAINT[c.status].cls}`}>
              {STATUS_COMPLAINT[c.status].label}
            </span>
            <button className="text-slate-300 hover:text-slate-500"><MoreHorizontal className="w-4 h-4"/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page: CargoShare ─────────────────────────────────────────
function CargoShare() {
  return (
    <div className="space-y-6">
      {/* Hero banner */}
      <div className="bg-gradient-to-r from-[#0f2040] to-[#1e3a5f] rounded-2xl p-7 text-white relative overflow-hidden shadow-sm">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 flex items-center justify-center">
          <Share2 className="w-32 h-32"/>
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Share2 className="w-5 h-5 text-[#e8820c]"/>
            <span className="text-[#e8820c] font-bold text-sm uppercase tracking-widest">CargoShare Network</span>
          </div>
          <h2 className="text-2xl font-extrabold mb-2">Partagez vos capacités,<br/>maximisez vos revenus</h2>
          <p className="text-white/60 text-sm max-w-md">Collaborez avec des agences vérifiées sur le même réseau. Publiez vos trajets, trouvez des partenaires, et ne repartez plus à vide.</p>
          <button className="mt-5 bg-[#e8820c] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#d4720a] transition-colors shadow-sm">
            Publier une capacité disponible
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-4">
          <h3 className="font-bold text-[#0f2040]">Agences partenaires disponibles</h3>
          {CARGO_PARTNERS.map((p,i)=>(
            <motion.div key={p.name} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:border-[#e8820c]/30 hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#e8820c]/10 rounded-xl flex items-center justify-center">
                    <Truck className="w-5 h-5 text-[#e8820c]"/>
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2040]">{p.name}</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3"/>{p.city} · {p.dest}</div>
                  </div>
                </div>
                <span className={`text-xs font-bold border px-2.5 py-1 rounded-full ${p.badge==="Vérifié" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-blue-50 text-blue-700 border-blue-100"}`}>
                  {p.badge}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1 text-slate-500"><Package className="w-3.5 h-3.5 text-[#e8820c]"/>Capacité: <strong className="text-[#0f2040]">{p.cap}</strong></span>
                  <span className="flex items-center gap-1 text-slate-500"><Star className="w-3.5 h-3.5 fill-[#e8820c] text-[#e8820c]"/><strong>{p.rating}</strong></span>
                </div>
                <button className="text-sm font-bold text-[#e8820c] border border-[#e8820c]/30 px-3 py-1.5 rounded-xl hover:bg-[#e8820c]/5 transition-colors flex items-center gap-1">
                  Contacter <ArrowRight className="w-3.5 h-3.5"/>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-[#0f2040]">Mes publications</h3>
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide font-semibold">Capacité disponible</div>
            <div className="font-bold text-[#0f2040]">Casablanca → Paris</div>
            <div className="text-xs text-slate-400 mt-1">15 mai · 2 t disponibles</div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full font-semibold">Active</span>
              <span className="text-xs text-slate-400">3 demandes reçues</span>
            </div>
          </div>
          <div className="bg-[#e8820c]/5 border border-[#e8820c]/20 rounded-2xl p-5 text-center">
            <Globe className="w-8 h-8 text-[#e8820c] mx-auto mb-2 opacity-60"/>
            <p className="text-xs text-slate-400">Publiez vos trajets pour recevoir des demandes d'autres agences.</p>
            <button className="mt-3 text-xs font-bold text-[#e8820c] hover:underline flex items-center gap-1 mx-auto">
              <Plus className="w-3.5 h-3.5"/>Ajouter un trajet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP SHELL
// ═══════════════════════════════════════════════════════════════
const NAV_ITEMS = [
  { id:"dashboard",   label:"Tableau de bord",       icon:<LayoutDashboard className="w-4.5 h-4.5"/> },
  { id:"trips",       label:"Gestion des trajets",   icon:<Truck className="w-4.5 h-4.5"/>          },
  { id:"parcels",     label:"Colis",                 icon:<Package className="w-4.5 h-4.5"/>        },
  { id:"clients",     label:"Clients",               icon:<Users className="w-4.5 h-4.5"/>          },
  { id:"invoices",    label:"Factures & Paiements",  icon:<CreditCard className="w-4.5 h-4.5"/>     },
  { id:"employees",   label:"Employés",              icon:<UserCog className="w-4.5 h-4.5"/>        },
  { id:"complaints",  label:"Réclamations",          icon:<MessageSquare className="w-4.5 h-4.5"/>  },
  { id:"cargoShare",  label:"CargoShare",            icon:<Share2 className="w-4.5 h-4.5"/>         },
] as const;

const PAGE_TITLES: Record<Page, string> = {
  dashboard:  "Tableau de bord",
  trips:      "Gestion des trajets",
  parcels:    "Colis",
  clients:    "Clients",
  invoices:   "Factures & Paiements",
  employees:  "Employés",
  complaints: "Réclamations",
  cargoShare: "CargoShare Network",
};

export function AgencyApp() {
  const [page, setPage] = useState<Page>("dashboard");
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const NOTIFICATIONS = [
    { text:"Nouveau colis CT-2026-58393 créé",   time:"Il y a 5 min",   dot:"bg-[#e8820c]" },
    { text:"Réclamation REC-038 reçue",          time:"Il y a 22 min",  dot:"bg-red-400"   },
    { text:"Facture FAC-2026-035 en retard",     time:"Hier",           dot:"bg-amber-400" },
    { text:"Trajet TR-2026-041 en cours",        time:"Hier",           dot:"bg-blue-400"  },
  ];

  const pages: Record<Page, React.ReactNode> = {
    dashboard:  <Dashboard/>,
    trips:      <Trips/>,
    parcels:    <Parcels/>,
    clients:    <Clients/>,
    invoices:   <Invoices/>,
    employees:  <Employees/>,
    complaints: <Complaints/>,
    cargoShare: <CargoShare/>,
  };

  return (
    <div className="flex h-screen bg-[#f7fafd] font-['Inter'] overflow-hidden text-[#0f2040]">

      {/* ── SIDEBAR ── */}
      <aside className="w-60 bg-[#0f2040] flex flex-col h-full flex-shrink-0 shadow-xl">
        {/* Logo */}
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/10">
          <div className="w-7 h-7 bg-[#e8820c] rounded-lg flex items-center justify-center shadow-md">
            <Truck className="w-3.5 h-3.5 text-white"/>
          </div>
          <span className="text-white font-extrabold text-lg tracking-tight">
            Cargo<span className="text-[#e8820c]">Trust</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id as Page)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left group ${
                  active
                    ? "bg-[#e8820c] text-white shadow-md shadow-[#e8820c]/20"
                    : "text-white/60 hover:bg-white/8 hover:text-white"
                }`}
              >
                <span className={`flex-shrink-0 ${active ? "text-white" : "text-white/40 group-hover:text-white/70"}`}>
                  {item.icon}
                </span>
                {item.label}
                {item.id === "complaints" && (
                  <span className="ml-auto text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center font-bold">2</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Agency profile (bottom of sidebar) */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/8 transition-colors group relative"
          >
            <div className="w-8 h-8 bg-[#e8820c] rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-white text-xs shadow">
              AT
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-white text-xs font-bold truncate">Atlas Cargo Intl</div>
              <div className="text-white/40 text-xs truncate">Tanger · Pro</div>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-white/30 transition-transform ${profileOpen ? "rotate-180" : ""}`}/>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity:0, y:8, scale:0.97 }}
                animate={{ opacity:1, y:0, scale:1 }}
                exit={{ opacity:0, y:8, scale:0.97 }}
                transition={{ duration:0.15 }}
                className="mt-1 bg-[#1e3a5f] border border-white/10 rounded-xl overflow-hidden shadow-xl"
              >
                {[
                  { icon:<Building2 className="w-3.5 h-3.5"/>,  label:"Profil agence" },
                  { icon:<Shield className="w-3.5 h-3.5"/>,     label:"Abonnement" },
                  { icon:<FileText className="w-3.5 h-3.5"/>,   label:"Journaux d'audit" },
                  { icon:<Settings className="w-3.5 h-3.5"/>,   label:"Paramètres" },
                ].map(item=>(
                  <button key={item.label}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs text-white/60 hover:bg-white/10 hover:text-white transition-colors">
                    <span className="text-white/30">{item.icon}</span>{item.label}
                  </button>
                ))}
                <div className="border-t border-white/10">
                  <button className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs text-red-400 hover:bg-red-500/10 transition-colors">
                    <LogOut className="w-3.5 h-3.5"/>Déconnexion
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* ── TOP NAV ── */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 flex-shrink-0 shadow-sm">
          <div>
            <h1 className="text-base font-extrabold text-[#0f2040]">{PAGE_TITLES[page]}</h1>
            <div className="text-xs text-slate-400">Jeudi 29 mai 2026</div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm w-48">
              <Search className="w-3.5 h-3.5 text-slate-300"/>
              <input className="outline-none bg-transparent flex-1 text-xs placeholder-slate-300 text-[#0f2040]" placeholder="Recherche rapide…"/>
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                className="w-9 h-9 border border-slate-200 bg-white rounded-xl flex items-center justify-center hover:bg-slate-50 transition-colors relative"
              >
                <Bell className="w-4 h-4 text-slate-400"/>
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">4</span>
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity:0, y:8, scale:0.97 }}
                    animate={{ opacity:1, y:0, scale:1 }}
                    exit={{ opacity:0, y:8, scale:0.97 }}
                    transition={{ duration:0.15 }}
                    className="absolute right-0 top-11 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0f2040]">Notifications</span>
                      <span className="text-xs text-[#e8820c] font-semibold cursor-pointer hover:underline">Tout marquer lu</span>
                    </div>
                    <div className="divide-y divide-slate-50">
                      {NOTIFICATIONS.map((n,i)=>(
                        <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer">
                          <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.dot}`}/>
                          <div>
                            <div className="text-xs font-semibold text-[#0f2040]">{n.text}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{n.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-2.5 border-t border-slate-100 text-center">
                      <button className="text-xs text-[#e8820c] font-semibold hover:underline">Voir toutes les notifications</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User avatar */}
            <div className="flex items-center gap-2 border border-slate-200 bg-white rounded-xl px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="w-6 h-6 bg-[#0f2040] rounded-lg flex items-center justify-center text-white text-xs font-bold">Y</div>
              <div className="hidden sm:block">
                <div className="text-xs font-bold text-[#0f2040] leading-none">Yousra B.</div>
                <div className="text-[10px] text-slate-400">Manager</div>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-300"/>
            </div>
          </div>
        </header>

        {/* ── PAGE CONTENT ── */}
        <main className="flex-1 overflow-y-auto p-6"
          onClick={() => { setProfileOpen(false); setNotifOpen(false); }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }}
              transition={{ duration:0.18 }}
            >
              {pages[page]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
