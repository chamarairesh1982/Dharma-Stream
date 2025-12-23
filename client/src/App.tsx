import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

// Pages
import Home from "@/pages/Home";
import SermonList from "@/pages/SermonList";
import SermonDetail from "@/pages/SermonDetail";
import Articles from "@/pages/Articles";
import ArticleDetail from "@/pages/ArticleDetail";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Sinhala Routes (Default) */}
      <Route path="/" component={Home} />
      <Route path="/sermons" component={SermonList} />
      <Route path="/sermons/:slug" component={SermonDetail} />
      <Route path="/articles" component={Articles} />
      <Route path="/articles/:slug" component={ArticleDetail} />

      {/* English Routes */}
      <Route path="/en" component={Home} />
      <Route path="/en/sermons" component={SermonList} />
      <Route path="/en/sermons/:slug" component={SermonDetail} />
      <Route path="/en/articles" component={Articles} />
      <Route path="/en/articles/:slug" component={ArticleDetail} />

      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <div className="flex flex-col min-h-screen font-sans bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
            <Navigation />
            <main className="flex-grow">
              <Router />
            </main>
            <Footer />
            <Toaster />
          </div>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
