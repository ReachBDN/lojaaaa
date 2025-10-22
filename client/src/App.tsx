import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import StorePage from "@/pages/StorePage";
import AdminPage from "@/pages/AdminPage";
import LoginPage from "@/pages/LoginPage";

function AppContent() {
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  // If trying to access admin without login
  if (currentView === 'admin' && !user) {
    return <LoginPage onLoginSuccess={() => setCurrentView('admin')} />;
  }

  return (
    <>
      {currentView === 'store' ? (
        <StorePage onAdminClick={() => setCurrentView('admin')} />
      ) : (
        <AdminPage onBackToStore={() => setCurrentView('store')} />
      )}
      <Toaster />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <AppContent />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
