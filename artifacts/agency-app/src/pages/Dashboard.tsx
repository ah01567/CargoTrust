import { Package, Truck, TrendingUp, Star, ChevronRight, Calendar, Users, AlertCircle, Share2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useGetDashboardStats, useGetDashboardRecentParcels, useGetDashboardUpcomingTrip, useListComplaints } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { mockComplaints, mockDashboardStats, mockParcels, mockUpcomingTrip } from "@/lib/mock-agency-data";

function StatCard({ title, value, sub, icon, trend, color = "orange" }: {
  title: string; value: string | number; sub: string;
  icon: React.ReactNode; trend?: "up" | "down"; color?: "orange" | "blue" | "green" | "purple";
}) {
  const colors = {
    orange: "bg-orange-50 text-primary",
    blue:   "bg-blue-50 text-blue-600",
    green:  "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  };
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-dashboard transition-shadow hover:shadow-md">
      <div className="mb-4 flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}>{icon}</div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-bold ${trend==="up" ? "text-emerald-600" : "text-red-500"}`}>
            {trend==="up" ? <TrendingUp className="w-3 h-3"/> : <TrendingUp className="w-3 h-3 transform rotate-180"/>}
            {trend==="up" ? "+12%" : "-3%"}
          </div>
        )}
      </div>
      <div className="text-2xl font-black leading-tight text-[#152342]">{value}</div>
      <div className="mt-0.5 text-sm font-bold text-[#152342]">{title}</div>
      <div className="mt-0.5 text-xs font-medium text-slate-400">{sub}</div>
    </div>
  );
}

const STATUS_PARCEL: Record<string, { label: string; cls: string }> = {
  delivered:  { label: "Livré",         cls: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  transit:    { label: "En transit",    cls: "bg-blue-50 text-blue-700 border-blue-100" },
  pending:    { label: "En attente",    cls: "bg-amber-50 text-amber-700 border-amber-100" },
  issue:      { label: "Problème",      cls: "bg-red-50 text-red-700 border-red-100" },
};

function numberOrZero(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function hasDashboardActivity(stats: typeof mockDashboardStats) {
  return [
    stats.activeParcels,
    stats.tripsThisMonth,
    stats.revenueThisMonth,
    stats.satisfactionScore,
    stats.deliveredToday,
    stats.openComplaints,
  ].some((value) => value > 0);
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: parcels, isLoading: parcelsLoading } = useGetDashboardRecentParcels();
  const { data: trip, isLoading: tripLoading } = useGetDashboardUpcomingTrip();
  const { data: complaints, isLoading: complaintsLoading } = useListComplaints({ status: "open" });
  const recentParcels = Array.isArray(parcels) && parcels.length ? parcels : mockParcels;
  const openComplaints = Array.isArray(complaints) && complaints.length ? complaints : mockComplaints.filter((item) => item.status === "open");
  const upcomingTrip = trip ?? mockUpcomingTrip;
  const apiDashboardStats = stats
    ? {
        activeParcels: numberOrZero(stats.activeParcels),
        tripsThisMonth: numberOrZero(stats.tripsThisMonth),
        revenueThisMonth: numberOrZero(stats.revenueThisMonth),
        satisfactionScore: numberOrZero(stats.satisfactionScore),
        deliveredToday: numberOrZero(stats.deliveredToday),
        openComplaints: numberOrZero(stats.openComplaints),
      }
    : null;
  const dashboardStats = apiDashboardStats && hasDashboardActivity(apiDashboardStats)
    ? apiDashboardStats
    : mockDashboardStats;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsLoading && stats ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
        ) : dashboardStats ? (
          <>
            <StatCard title="Colis actifs" value={dashboardStats.activeParcels} sub={`${dashboardStats.deliveredToday} livrés aujourd'hui`} icon={<Package className="w-5 h-5"/>} trend="up" color="orange" />
            <StatCard title="Trajets ce mois" value={dashboardStats.tripsThisMonth} sub="En cours" icon={<Truck className="w-5 h-5"/>} trend="up" color="blue" />
            <StatCard title="Revenus (mai)" value={`${dashboardStats.revenueThisMonth.toLocaleString()} DH`} sub="vs mois précédent" icon={<TrendingUp className="w-5 h-5"/>} trend="up" color="green" />
            <StatCard title="Satisfaction client" value={`${dashboardStats.satisfactionScore} / 5`} sub="Sur tous les avis" icon={<Star className="w-5 h-5"/>} color="purple" />
          </>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <div className="bg-white border border-slate-100 rounded-2xl shadow-dashboard">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-base font-black text-[#152342]">Derniers colis</h2>
            <Link href="/agency/parcels">
              <Button variant="link" className="h-auto p-0 text-xs font-bold text-primary hover:no-underline">
                Voir tout <ChevronRight className="w-3.5 h-3.5"/>
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-slate-100/70">
            {parcelsLoading ? (
               <div className="p-5 space-y-4">
                 {[1,2,3].map(i => <Skeleton key={i} className="h-10 w-full" />)}
               </div>
            ) : recentParcels.length ? recentParcels.slice(0,5).map(p => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-slate-50/70">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-orange-50">
                  <Package className="w-4 h-4 text-primary"/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-sm font-bold text-[#152342]">{p.trackingNumber}</div>
                  <div className="truncate text-xs font-medium text-slate-400">{p.clientName} · {p.origin} → {p.destination}</div>
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${STATUS_PARCEL[p.status]?.cls || 'bg-slate-50 text-slate-700'}`}>
                  {STATUS_PARCEL[p.status]?.label || p.status}
                </span>
                <span className="ml-1 hidden text-xs font-medium text-slate-300 sm:block">
                  {new Date(p.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                </span>
              </div>
            )) : (
              <div className="p-8 text-center text-slate-400 text-sm">Aucun colis récent</div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="dark-panel rounded-2xl p-5 text-white">
            <div className="mb-3 flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary"/>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">Prochain trajet</span>
            </div>
            {tripLoading && trip ? (
              <Skeleton className="h-20 w-full bg-white/10" />
            ) : upcomingTrip ? (
              <>
                <div className="text-lg font-bold leading-tight">{upcomingTrip.route}</div>
                <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-white/60">
                  <Calendar className="h-3.5 w-3.5"/>
                  {new Date(upcomingTrip.departureDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-white/60">
                  <Users className="h-3.5 w-3.5"/>{upcomingTrip.driverName}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-medium text-white/50">Capacité utilisée</span>
                  <span className="text-sm font-bold text-primary">{upcomingTrip.usedCapacityKg} / {upcomingTrip.totalCapacityKg} kg</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-primary" style={{width:`${Math.min(100, (upcomingTrip.usedCapacityKg / upcomingTrip.totalCapacityKg)*100)}%`}}/>
                </div>
              </>
            ) : (
              <div className="text-sm text-white/60">Aucun trajet planifié</div>
            )}
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-dashboard">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-[#152342]">Réclamations ouvertes</span>
              <span className="rounded-full border border-red-100 bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600">
                {dashboardStats?.openComplaints ?? 0}
              </span>
            </div>
            {complaintsLoading && complaints ? (
              <Skeleton className="h-16 w-full" />
            ) : openComplaints.length ? openComplaints.slice(0,2).map(c=>(
              <div key={c.id} className="flex items-center gap-2.5 border-b border-slate-100/70 py-2 last:border-0">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0"/>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-xs font-bold text-[#152342]">{c.type}</div>
                  <div className="text-xs font-medium text-slate-400">{c.clientName}</div>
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
