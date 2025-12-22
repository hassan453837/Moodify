import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/Navigation";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Detect from "@/pages/Detect";
import Manual from "@/pages/Manual";
import Playlist from "@/pages/Playlist";
import About from "@/pages/About";

function Router() {
  useKeyboardShortcuts();

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navigation />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/detect" component={Detect} />
        <Route path="/manual" component={Manual} />
        <Route path="/playlist" component={Playlist} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
