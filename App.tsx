import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { HomePage } from "./components/HomePage";
import { LoginPage } from "./components/LoginPage";
import { ProjectInfoPage } from "./components/ProjectInfoPage";
import { CompaniesPage } from "./components/CompaniesPage";

const queryClient = new QueryClient();

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage />;
      case 'login':
        return <LoginPage />;
      case 'project-info':
        return <ProjectInfoPage />;
      case 'companies':
        return <CompaniesPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div className="min-h-screen bg-background">
          <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
          <main className="ml-0 lg:ml-64 transition-all duration-300">
            <div className="p-4 lg:p-8">
              {renderActiveSection()}
            </div>
          </main>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
