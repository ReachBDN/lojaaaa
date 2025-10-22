import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminProductsTable from "@/components/AdminProductsTable";
import { Card } from "@/components/ui/card";
import { Package, FolderOpen, TrendingUp, DollarSign } from "lucide-react";
import product1 from '@assets/generated_images/Pink_girl_dress_product_e4317f2c.png';
import product2 from '@assets/generated_images/Yellow_baby_romper_product_03750ccf.png';
import product3 from '@assets/generated_images/Blue_boy_shirt_product_67220072.png';
import product4 from '@assets/generated_images/Mint_green_dress_product_6d8aabd3.png';

interface AdminPageProps {
  onBackToStore: () => void;
}

// TODO: remove mock functionality - replace with real data from backend
const mockProducts = [
  { id: 1, name: 'Vestido Rosa com Babados', category: 'Meninas', price: 89.90, image: product1 },
  { id: 2, name: 'Macacão Amarelo Bebê', category: 'Bebês', price: 65.00, image: product2 },
  { id: 3, name: 'Camiseta Azul Menino', category: 'Meninos', price: 45.90, image: product3 },
  { id: 4, name: 'Vestido Verde Menta', category: 'Meninas', price: 95.00, image: product4 },
];

export default function AdminPage({ onBackToStore }: AdminPageProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');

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
                      {mockProducts.length}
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
                    <p className="text-2xl font-bold" data-testid="text-stat-categories">4</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 overflow-visible">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Vendas (mês)</p>
                    <p className="text-2xl font-bold" data-testid="text-stat-sales">42</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 overflow-visible">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-yellow-500/10 rounded-lg">
                    <DollarSign className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Receita</p>
                    <p className="text-2xl font-bold" data-testid="text-stat-revenue">R$ 3.500</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'produtos':
        return (
          <AdminProductsTable
            products={mockProducts}
            onEdit={(id) => console.log('Edit product:', id)}
            onDelete={(id) => console.log('Delete product:', id)}
            onAdd={() => console.log('Add new product')}
          />
        );

      case 'categorias':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold font-serif" data-testid="text-categories-admin-title">
                Categorias
              </h1>
              <p className="text-muted-foreground" data-testid="text-categories-admin-description">
                Gerencie as categorias da loja
              </p>
            </div>
            <Card className="p-8 overflow-visible">
              <p className="text-muted-foreground text-center">
                Funcionalidade de gerenciamento de categorias será implementada aqui
              </p>
            </Card>
          </div>
        );

      case 'configuracoes':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold font-serif" data-testid="text-settings-title">
                Configurações
              </h1>
              <p className="text-muted-foreground" data-testid="text-settings-description">
                Configure sua loja
              </p>
            </div>
            <Card className="p-8 overflow-visible">
              <p className="text-muted-foreground text-center">
                Configurações da loja serão implementadas aqui
              </p>
            </Card>
          </div>
        );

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
