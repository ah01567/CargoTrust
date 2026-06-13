import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  Users, 
  CreditCard, 
  UserCog, 
  AlertCircle, 
  Share2,
  ChevronUp,
  FileClock,
  LogOut,
  Bell,
  ShieldCheck,
  User,
  Search,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { href: "/agency", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/agency/parcels", icon: Package, label: "Colis" },
  { href: "/agency/trips", icon: Truck, label: "Trajets" },
  { href: "/agency/clients", icon: Users, label: "Clients" },
  { href: "/agency/invoices", icon: CreditCard, label: "Factures" },
  { href: "/agency/employees", icon: UserCog, label: "Employés" },
  { href: "/agency/complaints", icon: AlertCircle, label: "Réclamations" },
  { href: "/agency/cargo-share", icon: Share2, label: "CargoShare" },
];

function formatHeaderDate() {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const title = navItems.find(item => item.href === location)?.label || "Dashboard";

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#f4f7fb] text-[#152342]">
      <aside className="flex w-[72px] flex-shrink-0 flex-col justify-between bg-[#152342] text-white shadow-[12px_0_30px_rgba(21,35,66,0.08)] md:w-64">
        <div>
          <div className="flex h-16 items-center justify-center border-b border-white/10 px-3 md:justify-start md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-orange-950/20">
                <Truck className="h-5 w-5" />
              </div>
              <span className="hidden text-[22px] font-black tracking-tight text-white md:inline">
                Cargo<span className="text-primary">Trust</span>
              </span>
            </div>
          </div>
          
          <nav className="space-y-1.5 px-2.5 py-4 md:px-3.5">
            {navItems.map((item) => {
              const active = location === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={`relative flex min-h-10 cursor-pointer items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-all md:justify-start md:px-4 ${
                    active 
                      ? "bg-primary text-white shadow-lg shadow-orange-950/20" 
                      : "text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}>
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="hidden min-w-0 truncate md:inline">{item.label}</span>
                    {item.href === "/agency/complaints" && (
                      <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white md:static md:ml-auto md:h-6 md:min-w-6 md:px-1.5 md:text-xs">
                        2
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-3 md:p-5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary/30 md:justify-start"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-black text-white">
                  AM
                </div>
                <div className="hidden flex-1 min-w-0 flex-col md:flex">
                  <span className="truncate text-sm font-black text-white">Agency Manager</span>
                  <span className="truncate text-xs font-medium text-slate-400">manager@agency.ma</span>
                </div>
                <ChevronUp className="hidden h-4 w-4 flex-shrink-0 text-slate-500 md:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" side="top" className="w-56">
              <DropdownMenuItem>
                <User className="h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ShieldCheck className="h-4 w-4" />
                Subscription plan
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FileClock className="h-4 w-4" />
                Audit logs
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600 focus:text-red-600"
                onSelect={() => setLocation("/login")}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="flex h-16 flex-shrink-0 items-center justify-between gap-5 border-b border-slate-200/80 bg-white px-5 shadow-[0_2px_10px_rgba(21,35,66,0.08)] lg:px-6">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-black leading-tight text-[#152342]">{title}</h1>
            <p className="mt-0.5 text-xs font-medium capitalize text-slate-400">{formatHeaderDate()}</p>
          </div>
          <div className="flex min-w-0 items-center gap-3">
            <label className="hidden h-10 w-64 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 text-sm shadow-sm transition focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/10 lg:flex">
              <Search className="h-4 w-4 shrink-0 text-slate-300" />
              <input
                className="min-w-0 flex-1 bg-transparent font-medium text-[#152342] outline-none placeholder:text-slate-300"
                placeholder="Recherche rapide..."
              />
            </label>
            <Button variant="outline" size="icon" className="relative h-10 w-10 rounded-xl border-slate-200 bg-white text-slate-400 shadow-sm hover:text-primary">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white ring-4 ring-white">
                4
              </span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hidden h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 text-left shadow-sm transition hover:border-slate-300 sm:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#152342] text-xs font-black text-white">A</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-black text-[#152342]">Agency Manager</span>
                    <span className="block truncate text-xs font-medium text-slate-400">Manager</span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-300" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ShieldCheck className="h-4 w-4" />
                  Subscription plan
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileClock className="h-4 w-4" />
                  Audit logs
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-600"
                  onSelect={() => setLocation("/login")}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-5 lg:p-6">
          <div className="mx-auto max-w-6xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
