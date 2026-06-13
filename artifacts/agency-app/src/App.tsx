import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/components/layout/AppLayout";
import ChauffeurLayout from "@/components/layout/ChauffeurLayout";
import Dashboard from "@/pages/Dashboard";
import Parcels from "@/pages/Parcels";
import Trips from "@/pages/Trips";
import Clients from "@/pages/Clients";
import Invoices from "@/pages/Invoices";
import Employees from "@/pages/Employees";
import Complaints from "@/pages/Complaints";
import CargoShare from "@/pages/CargoShare";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import NotFound from "@/pages/not-found";
import ChauffeurHome from "@/pages/chauffeur/ChauffeurHome";
import ChauffeurParcelDetail from "@/pages/chauffeur/ChauffeurParcelDetail";
import ChauffeurProfile from "@/pages/chauffeur/ChauffeurProfile";
import ChauffeurScanner from "@/pages/chauffeur/ChauffeurScanner";
import ChauffeurSuccess from "@/pages/chauffeur/ChauffeurSuccess";
import ChauffeurTrip from "@/pages/chauffeur/ChauffeurTrip";
import AdminLayout from "@/components/layout/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import Agencies from "@/pages/admin/Agencies";
import AgencyDetail from "@/pages/admin/AgencyDetail";
import CreateAgency from "@/pages/admin/CreateAgency";
import AdminUsers from "@/pages/admin/Users";
import Subscriptions from "@/pages/admin/Subscriptions";
import Plans from "@/pages/admin/Plans";
import AdminPayments from "@/pages/admin/Payments";
import AdminInvoices from "@/pages/admin/Invoices";
import RevenueAnalytics from "@/pages/admin/RevenueAnalytics";
import AdminParcels from "@/pages/admin/Parcels";
import Countries from "@/pages/admin/Countries";
import Cities from "@/pages/admin/Cities";
import AdminRoutes from "@/pages/admin/Routes";
import Capacities from "@/pages/admin/Capacities";
import Collaborations from "@/pages/admin/Collaborations";
import Messages from "@/pages/admin/Messages";
import AdminComplaints from "@/pages/admin/Complaints";
import Announcement from "@/pages/admin/Announcement";
import Notifications from "@/pages/admin/Notifications";
import Badges from "@/pages/admin/Badges";
import Growth from "@/pages/admin/Growth";
import LocalAnalytics from "@/pages/admin/LocalAnalytics";
import TrustScores from "@/pages/admin/TrustScores";
import AuditLogs from "@/pages/admin/AuditLogs";
import Roles from "@/pages/admin/Roles";
import Settings from "@/pages/admin/Settings";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/">
        <Landing />
      </Route>
      <Route path="/login">
        <Login />
      </Route>
      <Route path="/chauffeur">
        <ChauffeurLayout>
          <ChauffeurHome />
        </ChauffeurLayout>
      </Route>
      <Route path="/chauffeur/scanner">
        <ChauffeurLayout>
          <ChauffeurScanner />
        </ChauffeurLayout>
      </Route>
      <Route path="/chauffeur/trip">
        <ChauffeurLayout>
          <ChauffeurTrip />
        </ChauffeurLayout>
      </Route>
      <Route path="/chauffeur/colis/:id">
        <ChauffeurLayout>
          <ChauffeurParcelDetail />
        </ChauffeurLayout>
      </Route>
      <Route path="/chauffeur/success">
        <ChauffeurLayout>
          <ChauffeurSuccess />
        </ChauffeurLayout>
      </Route>
      <Route path="/chauffeur/profile">
        <ChauffeurLayout>
          <ChauffeurProfile />
        </ChauffeurLayout>
      </Route>
      <Route path="/admin">
        <AdminLayout><AdminDashboard /></AdminLayout>
      </Route>
      <Route path="/admin/agences/creer">
        <AdminLayout><CreateAgency /></AdminLayout>
      </Route>
      <Route path="/admin/agences/:id">
        <AdminLayout><AgencyDetail /></AdminLayout>
      </Route>
      <Route path="/admin/agences">
        <AdminLayout><Agencies /></AdminLayout>
      </Route>
      <Route path="/admin/utilisateurs">
        <AdminLayout><AdminUsers /></AdminLayout>
      </Route>
      <Route path="/admin/abonnements">
        <AdminLayout><Subscriptions /></AdminLayout>
      </Route>
      <Route path="/admin/plans">
        <AdminLayout><Plans /></AdminLayout>
      </Route>
      <Route path="/admin/paiements">
        <AdminLayout><AdminPayments /></AdminLayout>
      </Route>
      <Route path="/admin/factures">
        <AdminLayout><AdminInvoices /></AdminLayout>
      </Route>
      <Route path="/admin/revenus">
        <AdminLayout><RevenueAnalytics /></AdminLayout>
      </Route>
      <Route path="/admin/colis">
        <AdminLayout><AdminParcels /></AdminLayout>
      </Route>
      <Route path="/admin/pays">
        <AdminLayout><Countries /></AdminLayout>
      </Route>
      <Route path="/admin/villes">
        <AdminLayout><Cities /></AdminLayout>
      </Route>
      <Route path="/admin/routes">
        <AdminLayout><AdminRoutes /></AdminLayout>
      </Route>
      <Route path="/admin/capacites">
        <AdminLayout><Capacities /></AdminLayout>
      </Route>
      <Route path="/admin/collaborations">
        <AdminLayout><Collaborations /></AdminLayout>
      </Route>
      <Route path="/admin/messages">
        <AdminLayout><Messages /></AdminLayout>
      </Route>
      <Route path="/admin/reclamations">
        <AdminLayout><AdminComplaints /></AdminLayout>
      </Route>
      <Route path="/admin/annonces">
        <AdminLayout><Announcement /></AdminLayout>
      </Route>
      <Route path="/admin/notifications">
        <AdminLayout><Notifications /></AdminLayout>
      </Route>
      <Route path="/admin/badges">
        <AdminLayout><Badges /></AdminLayout>
      </Route>
      <Route path="/admin/croissance">
        <AdminLayout><Growth /></AdminLayout>
      </Route>
      <Route path="/admin/analytiques-locales">
        <AdminLayout><LocalAnalytics /></AdminLayout>
      </Route>
      <Route path="/admin/trust-scores">
        <AdminLayout><TrustScores /></AdminLayout>
      </Route>
      <Route path="/admin/audit">
        <AdminLayout><AuditLogs /></AdminLayout>
      </Route>
      <Route path="/admin/roles">
        <AdminLayout><Roles /></AdminLayout>
      </Route>
      <Route path="/admin/parametres">
        <AdminLayout><Settings /></AdminLayout>
      </Route>
      <Route path="/agency">
        <AppLayout>
          <Dashboard />
        </AppLayout>
      </Route>
      <Route path="/agency/parcels">
        <AppLayout>
          <Parcels />
        </AppLayout>
      </Route>
      <Route path="/agency/trips">
        <AppLayout>
          <Trips />
        </AppLayout>
      </Route>
      <Route path="/agency/clients">
        <AppLayout>
          <Clients />
        </AppLayout>
      </Route>
      <Route path="/agency/invoices">
        <AppLayout>
          <Invoices />
        </AppLayout>
      </Route>
      <Route path="/agency/employees">
        <AppLayout>
          <Employees />
        </AppLayout>
      </Route>
      <Route path="/agency/complaints">
        <AppLayout>
          <Complaints />
        </AppLayout>
      </Route>
      <Route path="/agency/cargo-share">
        <AppLayout>
          <CargoShare />
        </AppLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
