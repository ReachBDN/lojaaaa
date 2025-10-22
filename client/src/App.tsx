import { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import StorePage from "@/pages/StorePage";
import AdminPage from "@/pages/AdminPage";
import LoginPage from "@/pages/LoginPage";
import PromotionPage from "@/pages/PromotionPage";

type View = 'store' | 'admin' | 'promotion';

function AppContent() {
  const [currentView, setCurrentView] = useState<View>('store');
  const [selectedBannerId, setSelectedBannerId] = useState<string | null>(null);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const { user, isLoading } = useAuth();

  // Detectar rota /admin9 para acessar painel
  useEffect(() => {
    const checkAdminRoute = () => {
      if (window.location.pathname === '/admin9') {
        setCurrentView('admin');
      }
    };

    checkAdminRoute();
    window.addEventListener('popstate', checkAdminRoute);
    
    return () => window.removeEventListener('popstate', checkAdminRoute);
  }, []);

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

  const handleBannerClick = (bannerId: string) => {
    setSelectedBannerId(bannerId);
    setCurrentView('promotion');
  };

  const handleBackToStore = (categorySlug?: string) => {
    setCurrentView('store');
    setSelectedBannerId(null);
    setSelectedCategorySlug(categorySlug || null);
    // Limpar URL ao voltar para loja
    if (window.location.pathname === '/admin9') {
      window.history.pushState({}, '', '/');
    }
  };

  return (
    <>
      {currentView === 'store' && (
        <StorePage 
          onAdminClick={() => {
            setCurrentView('admin');
            window.history.pushState({}, '', '/admin9');
          }}
          onBannerClick={handleBannerClick}
          initialCategorySlug={selectedCategorySlug}
        />
      )}
      {currentView === 'admin' && (
        <AdminPage onBackToStore={handleBackToStore} />
      )}
      {currentView === 'promotion' && selectedBannerId && (
        <PromotionPage
          bannerId={selectedBannerId}
          onBack={handleBackToStore}
          onAdminClick={() => setCurrentView('admin')}
        />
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
