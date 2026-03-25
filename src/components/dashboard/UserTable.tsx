
"use client";

import { 
  MoreVertical, 
  Pencil, 
  Trash2, 
  ShieldCheck, 
  Mail,
  Building2,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserProfile, AccountCategory } from "@/app/dashboard/users/page";

interface UserTableProps {
  users: UserProfile[];
  onEdit: (user: UserProfile) => void;
  onDelete: (id: string) => void;
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  const getCategoryColor = (cat: AccountCategory) => {
    switch (cat) {
      case "Administrador": return "bg-primary text-primary-foreground";
      case "Presidência": return "bg-accent text-accent-foreground";
      case "Colaborador": return "bg-muted text-muted-foreground border";
    }
  };

  return (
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
          {users.map((user) => (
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
                    <DropdownMenuItem onClick={() => onEdit(user)} className="gap-2">
                      <Pencil className="h-4 w-4" /> Editar Perfil
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(user.id)} className="gap-2 text-destructive font-bold">
                      <Trash2 className="h-4 w-4" /> Remover Acesso
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {users.length === 0 && (
        <div className="p-12 text-center text-muted-foreground font-medium">
          Nenhum colaborador encontrado.
        </div>
      )}
    </div>
  );
}
