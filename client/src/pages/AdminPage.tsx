import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminProductsPage from "@/pages/AdminProductsPage";
import CategoryManager from "@/components/CategoryManager";
import SiteSettings from "@/components/SiteSettings";
import BannerManager from "@/components/BannerManager";
import { Card } from "@/components/ui/card";
import { Package, FolderOpen, TrendingUp, DollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface AdminPageProps {
  onBackToStore: () => void;
}

export default function AdminPage({ onBackToStore }: AdminPageProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const { data: products } = useQuery<any[]>({
    queryKey: ["/api/products"],
  });

  const { data: categories } = useQuery<any[]>({
    queryKey: ["/api/categories"],
  });

  const style = {
    "--sidebar-width": "16rem",
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold font-serif" data-testid="text-dashboard-title">Dashboard</h1>
              <p className="text-muted-foreground" data-testid="text-dashboard-description">
                Visão geral da sua loja
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="p-6 overflow-visible">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Produtos</p>
                    <p className="text-2xl font-bold" data-testid="text-stat-products">
                      {products?.length || 0}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 overflow-visible">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <FolderOpen className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Categorias</p>
                    <p className="text-2xl font-bold" data-testid="text-stat-categories">
                      {categories?.length || 0}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 overflow-visible">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Produtos Ativos</p>
                    <p className="text-2xl font-bold" data-testid="text-stat-active">
                      {products?.filter((p: any) => p.isActive).length || 0}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 overflow-visible">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-yellow-500/10 rounded-lg">
                    <DollarSign className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Valor Total</p>
                    <p className="text-2xl font-bold" data-testid="text-stat-value">
                      R$ {products?.reduce((sum: number, p: any) => sum + parseFloat(p.price || "0"), 0).toFixed(2) || "0.00"}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'produtos':
        return <AdminProductsPage />;

      case 'categorias':
        return <CategoryManager />;

      case 'banners':
        return <BannerManager />;

      case 'configuracoes':
        return <SiteSettings />;

      default:
        return null;
    }
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onBackToStore={onBackToStore}
        />
        <div className="flex flex-col flex-1">
          <header className="flex items-center gap-4 border-b p-4">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h2 className="text-lg font-semibold font-serif">Painel Administrativo</h2>
          </header>
          <main className="flex-1 overflow-auto p-8">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
