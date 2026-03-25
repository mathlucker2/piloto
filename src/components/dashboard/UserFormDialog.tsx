
"use client";

import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { AccountCategory } from "@/app/dashboard/users/page";

interface UserFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEditing: boolean;
  formData: any;
  setFormData: (data: any) => void;
  onSave: () => void;
}

export function UserFormDialog({ 
  open, 
  onOpenChange, 
  isEditing, 
  formData, 
  setFormData, 
  onSave 
}: UserFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar Colaborador" : "Registrar Novo Acesso"}</DialogTitle>
          <DialogDescription>
            Configure os detalhes e permissões do usuário no sistema.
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
            <Label>Categoria da Conta</Label>
            <Select 
              value={formData.category}
              onValueChange={(v) => setFormData({...formData, category: v as AccountCategory})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o papel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Administrador">Administrador</SelectItem>
                <SelectItem value="Presidência">Presidência</SelectItem>
                <SelectItem value="Colaborador">Colaborador</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-[10px] text-muted-foreground italic">
              * A categoria define os níveis de visibilidade de eventos.
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={onSave}>{isEditing ? "Salvar Alterações" : "Criar Conta"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
