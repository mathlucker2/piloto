
"use client";

import { useState } from "react";
import { 
  Users, 
  Plus, 
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { UserTable } from "@/components/dashboard/UserTable";
import { UserFormDialog } from "@/components/dashboard/UserFormDialog";

export type AccountCategory = "Administrador" | "Presidência" | "Colaborador";

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  category: AccountCategory;
  status: "Ativo" | "Inativo";
}

export default function UserManagementPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);

  const [users, setUsers] = useState<UserProfile[]>([
    {
      id: "1",
      firstName: "Ana",
      lastName: "Paula",
      email: "ana.paula@instical.com",
      department: "Diretoria",
      category: "Administrador",
      status: "Ativo"
    },
    {
      id: "2",
      firstName: "Carlos",
      lastName: "Mendes",
      email: "carlos.m@instical.com",
      department: "Marketing",
      category: "Presidência",
      status: "Ativo"
    },
    {
      id: "3",
      firstName: "Julia",
      lastName: "Lopes",
      email: "julia.l@instical.com",
      department: "RH",
      category: "Colaborador",
      status: "Ativo"
    }
  ]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    category: "Colaborador" as AccountCategory
  });

  const filteredUsers = users.filter(user => 
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingUser(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      department: "",
      category: "Colaborador"
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user: UserProfile) => {
    setEditingUser(user);
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      department: user.department,
      category: user.category
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
    toast({
      title: "Usuário Removido",
      description: "O acesso foi revogado com sucesso.",
      variant: "destructive"
    });
  };

  const handleSave = () => {
    if (!formData.firstName || !formData.email) {
      toast({
        title: "Campos obrigatórios",
        description: "Nome e E-mail são necessários.",
        variant: "destructive"
      });
      return;
    }

    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
      toast({ title: "Usuário Atualizado" });
    } else {
      const newUser: UserProfile = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        status: "Ativo"
      };
      setUsers([...users, newUser]);
      toast({ title: "Usuário Criado" });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-3">
            <Users className="h-8 w-8 text-primary" />
            Gestão de Usuários
          </h1>
          <p className="text-muted-foreground mt-1">Administre acessos e permissões da organização.</p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-2 rounded-full shadow-lg shadow-primary/20">
          <Plus className="h-4 w-4" />
          Novo Usuário
        </Button>
      </div>

      <Card className="border-2 shadow-xl">
        <CardHeader className="pb-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Pesquisar por nome ou e-mail..." 
              className="pl-10 rounded-full bg-muted/50 border-none focus-visible:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <UserTable 
            users={filteredUsers} 
            onEdit={handleOpenEdit} 
            onDelete={handleDelete} 
          />
        </CardContent>
      </Card>

      <UserFormDialog 
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        isEditing={!!editingUser}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSave}
      />
    </div>
  );
}
