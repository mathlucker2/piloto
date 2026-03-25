"use client";

import Link from "next/link";
import { 
  CalendarDays, 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  X,
  Sun,
  Moon,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  isMobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  pathname: string;
  theme: "light" | "dark";
  toggleTheme: () => void;
  onLogout: () => void;
}

export function Sidebar({ 
  isOpen, 
  isMobileOpen, 
  setMobileOpen, 
  pathname, 
  theme, 
  toggleTheme, 
  onLogout 
}: SidebarProps) {
  const menuItems = [
    { name: "Painel Principal", href: "/dashboard", icon: LayoutDashboard },
    { name: "Gerenciar Usuários", href: "/dashboard/users", icon: Users, adminOnly: true },
  ];

  return (
    <>
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 bg-card border-r transform transition-all duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isOpen ? "w-64" : "w-0 lg:w-0 -translate-x-full lg:-translate-x-full overflow-hidden"}
        ${isMobileOpen ? "w-64 translate-x-0" : ""}
      `}>
        <div className="flex flex-col h-full w-64">
          <div className="p-6 border-b flex items-center gap-3">
            <CalendarDays className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-primary font-headline leading-tight">Calendário EMAP</span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="ml-auto lg:hidden" 
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  pathname === item.href 
                    ? "text-primary bg-primary/10" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}

            <div className="px-4 py-3 text-muted-foreground text-xs font-semibold uppercase tracking-wider mt-4">
              Sistema
            </div>
            <button 
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl font-medium transition-colors"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              Tema {theme === "light" ? "Escuro" : "Claro"}
            </button>
            <Link href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl font-medium transition-colors">
              <Settings className="h-5 w-5" />
              Configurações
            </Link>
          </nav>

          <div className="p-4 border-t">
            <Button 
              variant="ghost" 
              className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/5"
              onClick={onLogout}
            >
              <LogOut className="h-5 w-5" />
              Sair da Conta
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
