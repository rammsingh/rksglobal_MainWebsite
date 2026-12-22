import React from "react";
import { Switch, Route, Redirect, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import ServicesPage from "@/pages/ServicesPage";
import AboutPage from "@/pages/AboutPage";
import IndustriesPage from "@/pages/IndustriesPage";
import CaseStudiesPage from "@/pages/CaseStudiesPage";
import ContactPage from "@/pages/ContactPage";
import DigitalVaultPage from "@/pages/DigitalVaultPage";
import LegalPage from "@/pages/LegalPage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/">
        <Redirect to={window.location.hash === "#products" ? "/home#products" : "/about"} replace />
      </Route>
      <Route path="/home" component={Home} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/industries" component={IndustriesPage} />
      <Route path="/case-studies" component={CaseStudiesPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/digital-vault" component={DigitalVaultPage} />
      <Route path="/rks-digital-vault" component={DigitalVaultPage} />
      <Route path="/legal" component={LegalPage} />
      <Route path="/privacy-policy" component={LegalPage} />
      <Route path="/terms" component={LegalPage} />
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
