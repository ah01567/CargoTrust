import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import Parcels from "@/pages/Parcels";
import Trips from "@/pages/Trips";
import Clients from "@/pages/Clients";
import Invoices from "@/pages/Invoices";
import Employees from "@/pages/Employees";
import Complaints from "@/pages/Complaints";
import CargoShare from "@/pages/CargoShare";
import NotFound from "@/pages/not-found";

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
        <Redirect to="/agency" />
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
