
"use client";

import { useState } from "react";
import { 
  Users, 
  Plus, 
  MoreVertical, 
  Pencil, 
  Trash2, 
  ShieldCheck, 
  Search,
  Mail,
  Building2,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

type AccountCategory = "Administrador" | "Editor" | "Visualizador" | "Restrito";

interface UserProfile {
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
      category: "Editor",
      status: "Ativo"
    },
    {
      id: "3",
      firstName: "Julia",
      lastName: "Lopes",
      email: "julia.l@instical.com",
      department: "RH",
      category: "Visualizador",
      status: "Ativo"
    }
  ]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    category: "Visualizador" as AccountCategory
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
      category: "Visualizador"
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

  const getCategoryColor = (cat: AccountCategory) => {
    switch (cat) {
      case "Administrador": return "bg-primary text-primary-foreground";
      case "Editor": return "bg-accent text-accent-foreground";
      case "Visualizador": return "bg-muted text-muted-foreground border";
      case "Restrito": return "bg-destructive/10 text-destructive border-destructive/20";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-3">
            <Users className="h-8 w-8 text-primary" />
            Gestão de Usuários
          </h1>
          <p className="text-muted-foreground mt-1">Administre acessos, perfis e permissões da organização.</p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-2 rounded-full shadow-lg shadow-primary/20">
          <Plus className="h-4 w-4" />
          Novo Usuário
        </Button>
      </div>

      <Card className="border-2 shadow-xl">
        <CardHeader className="pb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Pesquisar por nome ou e-mail..." 
                className="pl-10 rounded-full bg-muted/50 border-none focus-visible:ring-primary"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="font-bold">Colaborador</TableHead>
                  <TableHead className="font-bold">Departamento</TableHead>
                  <TableHead className="font-bold">Categoria da Conta</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-primary/5 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border">
                          <AvatarImage src={`https://picsum.photos/seed/${user.id}/100/100`} />
                          <AvatarFallback>{user.firstName[0]}{user.lastName[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">{user.firstName} {user.lastName}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {user.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm font-medium">
                        <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                        {user.department}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`rounded-full px-3 py-0.5 text-[10px] font-black uppercase tracking-widest ${getCategoryColor(user.category)}`}>
                        <ShieldCheck className="h-3 w-3 mr-1" />
                        {user.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-green-500">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {user.status}
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleOpenEdit(user)} className="gap-2">
                            <Pencil className="h-4 w-4" /> Editar Perfil
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(user.id)} className="gap-2 text-destructive font-bold">
                            <Trash2 className="h-4 w-4" /> Remover Acesso
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredUsers.length === 0 && (
              <div className="p-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground/20 mx-auto mb-4" />
                <p className="text-muted-foreground font-medium">Nenhum colaborador encontrado.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingUser ? "Editar Colaborador" : "Registrar Novo Acesso"}</DialogTitle>
            <DialogDescription>
              Configure os detalhes e permissões de visibilidade do usuário no sistema.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="f-name">Nome</Label>
                <Input 
                  id="f-name" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="l-name">Sobrenome</Label>
                <Input 
                  id="l-name" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="u-email">E-mail Corporativo</Label>
              <Input 
                id="u-email" 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="u-dept">Departamento</Label>
              <Input 
                id="u-dept"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
              />
            </div>
            <div className="grid gap-2">
              <Label>Categoria da Conta (Nível de Visibilidade)</Label>
              <Select 
                value={formData.category}
                onValueChange={(v) => setFormData({...formData, category: v as AccountCategory})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o papel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Administrador">Administrador (Total)</SelectItem>
                  <SelectItem value="Editor">Editor (Cria e Edita)</SelectItem>
                  <SelectItem value="Visualizador">Visualizador (Somente Leitura)</SelectItem>
                  <SelectItem value="Restrito">Restrito (Somente Externos)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-[10px] text-muted-foreground italic">
                * A categoria define quais níveis de privacidade de eventos o usuário poderá visualizar.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave}>{editingUser ? "Salvar Alterações" : "Criar Conta"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
