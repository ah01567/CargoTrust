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
  Building2,
  LogOut,
  Bell,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";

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

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="flex h-[100dvh] w-full bg-slate-50 overflow-hidden">
      <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-white flex flex-col justify-between">
        <div>
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-bold text-foreground text-lg tracking-tight">CargoTrust</span>
            </div>
          </div>
          
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const active = location === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active 
                      ? "bg-primary/10 text-primary" 
                      : "text-slate-500 hover:text-foreground hover:bg-slate-50"
                  }`}>
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex flex-shrink-0 items-center justify-center text-xs font-bold text-slate-500">
              AM
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-sm font-bold text-foreground truncate">Agency Manager</span>
              <span className="text-xs text-slate-400 truncate">manager@agency.ma</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 flex-shrink-0">
          <h1 className="text-lg font-bold text-foreground capitalize">
            {navItems.find(item => item.href === location)?.label || "Dashboard"}
          </h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-slate-400">
              <SearchIcon className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-400">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-400">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function SearchIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}