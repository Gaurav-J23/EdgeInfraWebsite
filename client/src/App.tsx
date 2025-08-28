import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Provider from "@/pages/Provider";
import Consumer from "@/pages/Consumer";
import SignOn from "@/pages/SignOn";
import Security from "@/pages/Security";
import BecomeBuyer from "@/pages/BecomeBuyer";
import BecomeProvider from "@/pages/BecomeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/provider" component={Provider} />
          <Route path="/consumer" component={Consumer} />
          <Route path="/signon" component={SignOn} />
          <Route path="/security" component={Security} />
          <Route path="/become-buyer" component={BecomeBuyer} />
          <Route path="/become-provider" component={BecomeProvider} />
          
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
