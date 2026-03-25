
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { ProfileDialog } from "@/components/dashboard/ProfileDialog";
import { useToast } from "@/hooks/use-toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const [profileData, setProfileData] = useState({
    firstName: "Administrador",
    lastName: "Sistema",
    email: "admin@instical.com",
    department: "Tecnologia da Informação"
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark";
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const handleLogout = () => {
    router.push("/");
  };

  const handleUpdateProfile = (data: any) => {
    setProfileData(data);
    toast({
      title: "Perfil Atualizado",
      description: "Suas informações foram salvas com sucesso."
    });
    setIsProfileModalOpen(false);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-body transition-colors duration-300">
      <Sidebar 
        isOpen={isSidebarOpen} 
        isMobileOpen={isMobileMenuOpen} 
        setMobileOpen={setIsMobileMenuOpen}
        pathname={pathname}
        theme={theme}
        toggleTheme={toggleTheme}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
          toggleMobileMenu={() => setIsMobileMenuOpen(true)}
          toggleTheme={toggleTheme}
          theme={theme}
          onLogout={handleLogout}
          openProfile={() => setIsProfileModalOpen(true)}
        />

        <main className="flex-1 overflow-auto p-4 sm:p-8 bg-background transition-all duration-300">
          {children}
        </main>
      </div>

      <ProfileDialog 
        open={isProfileModalOpen} 
        onOpenChange={setIsProfileModalOpen}
        data={profileData}
        onSave={handleUpdateProfile}
      />
    </div>
  );
}
