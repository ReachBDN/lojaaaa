import { useState } from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import AdminSidebar from '../AdminSidebar';

export default function AdminSidebarExample() {
  const [currentPage, setCurrentPage] = useState('produtos');

  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar
          currentPage={currentPage}
          onNavigate={(page) => setCurrentPage(page)}
          onBackToStore={() => console.log('Back to store')}
        />
        <div className="flex-1 p-8">
          <h1 className="text-2xl font-bold">Current Page: {currentPage}</h1>
        </div>
      </div>
    </SidebarProvider>
  );
}
