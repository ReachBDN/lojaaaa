import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import StorePage from "@/pages/StorePage";
import AdminPage from "@/pages/AdminPage";

function App() {
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {currentView === 'store' ? (
          <StorePage onAdminClick={() => setCurrentView('admin')} />
        ) : (
          <AdminPage onBackToStore={() => setCurrentView('store')} />
        )}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
