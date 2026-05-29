import { Package, Truck, TrendingUp, Star, ChevronRight, Calendar, Users, AlertCircle, Share2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useGetDashboardStats, useGetDashboardRecentParcels, useGetDashboardUpcomingTrip, useListComplaints } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

function StatCard({ title, value, sub, icon, trend, color = "orange" }: {
  title: string; value: string | number; sub: string;
  icon: React.ReactNode; trend?: "up" | "down"; color?: "orange" | "blue" | "green" | "purple";
}) {
  const colors = {
    orange: "bg-primary/10 text-primary",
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
            {trend==="up" ? <TrendingUp className="w-3 h-3"/> : <TrendingUp className="w-3 h-3 transform rotate-180"/>}
            {trend==="up" ? "+12%" : "-3%"}
          </div>
        )}
      </div>
      <div className="text-2xl font-extrabold text-foreground">{value}</div>
      <div className="text-sm font-medium text-foreground mt-0.5">{title}</div>
      <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
    </div>
  );
}

const STATUS_PARCEL: Record<string, { label: string; cls: string }> = {
  delivered:  { label: "Livré",         cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  transit:    { label: "En transit",    cls: "bg-blue-50 text-blue-700 border-blue-100" },
  pending:    { label: "En attente",    cls: "bg-amber-50 text-amber-700 border-amber-100" },
  issue:      { label: "Problème",      cls: "bg-red-50 text-red-700 border-red-100" },
};

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: parcels, isLoading: parcelsLoading } = useGetDashboardRecentParcels();
  const { data: trip, isLoading: tripLoading } = useGetDashboardUpcomingTrip();
  const { data: complaints, isLoading: complaintsLoading } = useListComplaints({ status: "open" });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {statsLoading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
        ) : stats ? (
          <>
            <StatCard title="Colis actifs" value={stats.activeParcels} sub={`${stats.deliveredToday} livrés aujourd'hui`} icon={<Package className="w-5 h-5"/>} trend="up" color="orange" />
            <StatCard title="Trajets ce mois" value={stats.tripsThisMonth} sub="En cours" icon={<Truck className="w-5 h-5"/>} trend="up" color="blue" />
            <StatCard title="Revenus (mai)" value={`${stats.revenueThisMonth.toLocaleString()} DH`} sub="vs mois précédent" icon={<TrendingUp className="w-5 h-5"/>} trend="up" color="green" />
            <StatCard title="Satisfaction client" value={`${stats.satisfactionScore} / 5`} sub="Sur tous les avis" icon={<Star className="w-5 h-5"/>} color="purple" />
          </>
        ) : null}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
            <h2 className="font-bold text-foreground">Derniers colis</h2>
            <Link href="/agency/parcels">
              <Button variant="link" className="text-xs text-primary font-semibold h-auto p-0 px-2 flex items-center gap-1 hover:underline">
                Voir tout <ChevronRight className="w-3.5 h-3.5"/>
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {parcelsLoading ? (
               <div className="p-5 space-y-4">
                 {[1,2,3].map(i => <Skeleton key={i} className="h-10 w-full" />)}
               </div>
            ) : parcels?.length ? parcels.slice(0,5).map(p => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-4 h-4 text-primary"/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-foreground truncate">{p.trackingNumber}</div>
                  <div className="text-xs text-slate-400 truncate">{p.clientName} · {p.origin} → {p.destination}</div>
                </div>
                <span className={`text-xs font-semibold border px-2.5 py-0.5 rounded-full ${STATUS_PARCEL[p.status]?.cls || 'bg-slate-50 text-slate-700'}`}>
                  {STATUS_PARCEL[p.status]?.label || p.status}
                </span>
                <span className="text-xs text-slate-300 ml-1 hidden sm:block">
                  {new Date(p.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                </span>
              </div>
            )) : (
              <div className="p-8 text-center text-slate-400 text-sm">Aucun colis récent</div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 text-white shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Truck className="w-4 h-4 text-primary"/>
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">Prochain trajet</span>
            </div>
            {tripLoading ? (
              <Skeleton className="h-20 w-full bg-white/10" />
            ) : trip ? (
              <>
                <div className="font-bold text-lg">{trip.route}</div>
                <div className="text-white/60 text-sm mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5"/>
                  {new Date(trip.departureDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <div className="text-white/60 text-sm mt-0.5 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5"/>{trip.driverName}
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xs text-white/50">Capacité utilisée</span>
                  <span className="text-sm font-bold text-primary">{trip.usedCapacityKg} / {trip.totalCapacityKg} kg</span>
                </div>
                <div className="mt-2 bg-white/10 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{width:`${Math.min(100, (trip.usedCapacityKg / trip.totalCapacityKg)*100)}%`}}/>
                </div>
              </>
            ) : (
              <div className="text-sm text-white/60">Aucun trajet planifié</div>
            )}
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-foreground">Réclamations ouvertes</span>
              <span className="text-xs bg-red-50 text-red-600 border border-red-100 font-bold px-2 py-0.5 rounded-full">
                {stats?.openComplaints || 0}
              </span>
            </div>
            {complaintsLoading ? (
              <Skeleton className="h-16 w-full" />
            ) : complaints?.length ? complaints.slice(0,2).map(c=>(
              <div key={c.id} className="flex items-center gap-2.5 py-2 border-b border-slate-50 last:border-0">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0"/>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-foreground truncate">{c.type}</div>
                  <div className="text-xs text-slate-400">{c.clientName}</div>
                </div>
              </div>
            )) : (
               <div className="text-xs text-slate-400 py-2">Aucune réclamation ouverte</div>
            )}
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Share2 className="w-4 h-4 text-primary"/>
              <span className="text-sm font-bold text-primary">CargoShare</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Des agences partenaires ont de la capacité disponible vers l'Europe ce mois.
            </p>
            <Link href="/agency/cargo-share">
              <Button variant="link" className="mt-1 h-auto p-0 text-xs font-bold text-primary hover:underline flex items-center gap-1">
                Voir les offres <ArrowRight className="w-3 h-3"/>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
