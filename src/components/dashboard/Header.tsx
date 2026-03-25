
"use client";

import { 
  Menu, 
  PanelLeftClose, 
  PanelLeft, 
  Search, 
  Bell, 
  Clock, 
  User, 
  Moon, 
  Sun, 
  Settings, 
  LogOut 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface HeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
  toggleMobileMenu: () => void;
  toggleTheme: () => void;
  theme: "light" | "dark";
  onLogout: () => void;
  openProfile: () => void;
}

export function Header({ 
  toggleSidebar, 
  isSidebarOpen, 
  toggleMobileMenu, 
  toggleTheme, 
  theme, 
  onLogout, 
  openProfile 
}: HeaderProps) {
  const dailyActivities = [
    { id: "1", title: "Reunião de Planejamento", time: "14:00" },
    { id: "3", title: "Sincronização de Equipe", time: "16:30" }
  ];

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-4 sm:px-8">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden" 
          onClick={toggleMobileMenu}
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="hidden lg:flex text-muted-foreground hover:text-primary"
          onClick={toggleSidebar}
          title={isSidebarOpen ? "Recolher menu" : "Expandir menu"}
        >
          {isSidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
        </Button>

        <div className="hidden md:flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full w-64 border">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Pesquisar eventos..." 
            className="bg-transparent border-none text-sm focus:outline-none w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="p-4 border-b bg-muted/50">
              <h3 className="font-semibold text-sm">Atividades de Hoje</h3>
              <p className="text-xs text-muted-foreground">{format(new Date(), "EEEE, d 'de' MMMM", { locale: ptBR })}</p>
            </div>
            <div className="max-h-64 overflow-auto">
              {dailyActivities.length > 0 ? (
                dailyActivities.map((activity) => (
                  <div key={activity.id} className="p-4 border-b hover:bg-muted/30 transition-colors flex items-start gap-3">
                    <div className="mt-1 p-2 bg-primary/10 rounded-full">
                      <Clock className="h-3 w-3 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground text-sm">
                  Nenhuma atividade para hoje.
                </div>
              )}
            </div>
            <div className="p-2 border-t text-center">
              <Button variant="link" size="sm" className="text-xs">Ver calendário completo</Button>
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
              <Avatar className="h-9 w-9 border">
                <AvatarImage src="https://picsum.photos/seed/user123/100/100" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={openProfile}>
              <User className="mr-2 h-4 w-4" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem onClick={toggleTheme}>
              {theme === "light" ? <Moon className="mr-2 h-4 w-4" /> : <Sun className="mr-2 h-4 w-4" />}
              Tema {theme === "light" ? "Escuro" : "Claro"}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={onLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
