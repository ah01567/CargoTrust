import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  Barcode,
  Bell,
  ChevronDown,
  ChevronUp,
  Home,
  LogOut,
  Menu,
  Package,
  Search,
  ShieldCheck,
  Truck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const chauffeurNav = [
  { href: "/chauffeur", label: "Accueil", icon: Home },
  { href: "/chauffeur/scanner", label: "Code-barres", icon: Barcode },
  { href: "/chauffeur/trip", label: "Mon Trajet", icon: Package },
  { href: "/chauffeur/profile", label: "Profil", icon: User },
];

function isChauffeurAuthenticated() {
  return window.localStorage.getItem("cargotrust_chauffeur_auth") === "true";
}

function formatHeaderDate() {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export default function ChauffeurLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const title = chauffeurNav.find((item) => item.href === location)?.label || "Chauffeur";
  const email = window.localStorage.getItem("cargotrust_chauffeur_email") ?? "driver@chauffeur.com";

  useEffect(() => {
    if (!isChauffeurAuthenticated()) {
      setLocation("/login");
    }
  }, [setLocation]);

  function logout() {
    window.localStorage.removeItem("cargotrust_chauffeur_auth");
    window.localStorage.removeItem("cargotrust_chauffeur_email");
    setLocation("/login");
  }

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#f4f7fb] text-[#152342]">
      <aside className="hidden w-64 flex-shrink-0 flex-col justify-between bg-[#152342] text-white shadow-[12px_0_30px_rgba(21,35,66,0.08)] md:flex">
        <div>
          <div className="flex h-16 items-center justify-start border-b border-white/10 px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-orange-950/20">
                <Truck className="h-5 w-5" />
              </div>
              <span className="text-[22px] font-black tracking-tight text-white">
                Cargo<span className="text-primary">Trust</span>
              </span>
            </div>
          </div>

          <nav className="space-y-1.5 px-3.5 py-4">
            {chauffeurNav.map((item) => {
              const active = location === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <div
                    className={`relative flex min-h-10 cursor-pointer items-center justify-start gap-3 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                      active
                        ? "bg-primary text-white shadow-lg shadow-orange-950/20"
                        : "text-slate-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="min-w-0 truncate">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center justify-start gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-black text-white">
                  MR
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-black text-white">Mohamed Razi</span>
                  <span className="truncate text-xs font-medium text-slate-400">Chauffeur</span>
                </div>
                <ChevronUp className="h-4 w-4 flex-shrink-0 text-slate-500" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" side="top" className="w-56">
              <DropdownMenuItem onSelect={() => setLocation("/chauffeur/profile")}>
                <User className="h-4 w-4" />
                Profil
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ShieldCheck className="h-4 w-4" />
                Accès chauffeur
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600 focus:text-red-600" onSelect={logout}>
                <LogOut className="h-4 w-4" />
                Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-16 flex-shrink-0 items-center justify-between gap-5 border-b border-slate-200/80 bg-white px-4 shadow-[0_2px_10px_rgba(21,35,66,0.08)] md:hidden">
          <Link href="/chauffeur" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-orange-950/20">
              <Truck className="h-5 w-5" />
            </span>
            <span className="text-lg font-black tracking-tight">
              Cargo<span className="text-primary">Trust</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="relative h-10 w-10 rounded-xl border-slate-200 bg-white text-slate-400 shadow-sm hover:text-primary">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white ring-4 ring-white">
                2
              </span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl border-slate-200 bg-white text-slate-500 shadow-sm hover:text-primary">
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {chauffeurNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <DropdownMenuItem key={item.href} onSelect={() => setLocation(item.href)}>
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </DropdownMenuItem>
                  );
                })}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 focus:text-red-600" onSelect={logout}>
                  <LogOut className="h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <header className="hidden h-16 flex-shrink-0 items-center justify-between gap-5 border-b border-slate-200/80 bg-white px-5 shadow-[0_2px_10px_rgba(21,35,66,0.08)] md:flex lg:px-6">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-black leading-tight text-[#152342]">{title}</h1>
            <p className="mt-0.5 text-xs font-medium capitalize text-slate-400">{formatHeaderDate()}</p>
          </div>

          <div className="flex min-w-0 items-center gap-3">
            <label className="hidden h-10 w-64 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 text-sm shadow-sm transition focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/10 lg:flex">
              <Search className="h-4 w-4 shrink-0 text-slate-300" />
              <input
                className="min-w-0 flex-1 bg-transparent font-medium text-[#152342] outline-none placeholder:text-slate-300"
                placeholder="Rechercher un colis..."
              />
            </label>
            <Button variant="outline" size="icon" className="relative h-10 w-10 rounded-xl border-slate-200 bg-white text-slate-400 shadow-sm hover:text-primary">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white ring-4 ring-white">
                2
              </span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hidden h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 text-left shadow-sm transition hover:border-slate-300 sm:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#152342] text-xs font-black text-white">MR</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-black text-[#152342]">Mohamed Razi</span>
                    <span className="block truncate text-xs font-medium text-slate-400">{email}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-300" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onSelect={() => setLocation("/chauffeur/profile")}>
                  <User className="h-4 w-4" />
                  Profil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ShieldCheck className="h-4 w-4" />
                  Accès chauffeur
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 focus:text-red-600" onSelect={logout}>
                  <LogOut className="h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-5 pb-28 md:pb-5 lg:p-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white/95 shadow-[0_-8px_24px_rgba(21,35,66,0.08)] backdrop-blur md:hidden">
        <div className="mx-auto grid h-16 max-w-md grid-cols-4">
          {chauffeurNav.map((item) => {
            const Icon = item.icon;
            const active = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-bold ${active ? "text-primary" : "text-slate-400"}`}>
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
