
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setIsLoading(true);

    // Simulate login for demonstration
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
      toast({
        title: "Bem-vindo!",
        description: "Você acessou sua conta institucional com sucesso.",
      });
    }, 1000);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-[400px] space-y-8">
        <div className="flex flex-col items-center space-y-2 text-center">
          <div className="flex items-center gap-2 mb-2">
            <CalendarDays className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">InstiCal</h1>
          </div>
          <p className="text-sm text-muted-foreground font-body">
            Acesse sua plataforma institucional de eventos
          </p>
        </div>

        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Login</CardTitle>
            <CardDescription className="text-center">
              Entre com suas credenciais organizacionais
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail Institucional</Label>
                <Input id="email" type="email" placeholder="nome@organizacao.com" required disabled={isLoading} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Senha</Label>
                <Input id="password" type="password" required disabled={isLoading} />
              </div>
              <Button type="submit" className="w-full mt-2" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Acessar Sistema
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-center gap-2">
            <Button variant="link" className="text-xs text-muted-foreground" disabled={isLoading}>
              Esqueceu sua senha?
            </Button>
          </CardFooter>
        </Card>
        
        <p className="px-8 text-center text-sm text-muted-foreground">
          Ao clicar em continuar, você concorda com nossos{" "}
          <Link href="#" className="underline underline-offset-4 hover:text-primary">Termos</Link> e{" "}
          <Link href="#" className="underline underline-offset-4 hover:text-primary">Privacidade</Link>.
        </p>
      </div>
    </div>
  );
}

function Link({ children, className, href }: { children: React.ReactNode, className?: string, href: string }) {
  return <a href={href} className={className}>{children}</a>;
}
