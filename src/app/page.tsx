
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CalendarDays, ShieldCheck, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <CalendarDays className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary">InstiCal</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/login">
            Entrar
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex items-center justify-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                  Gestão Institucional de Eventos Simplificada
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Organize, agende e gerencie eventos institucionais com a potência da Inteligência Artificial.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/login">
                  <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20">
                    Começar Agora
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-white/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-bold">Acesso Seguro</h2>
                <p className="text-muted-foreground">Login institucional protegido para garantir a privacidade dos dados da sua organização.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-full bg-accent/20 text-accent-foreground">
                  <CalendarDays className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-bold">Calendário Interativo</h2>
                <p className="text-muted-foreground">Visualize todos os compromissos em uma interface fluida e responsiva de tela cheia.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-bold">Assistente com IA</h2>
                <p className="text-muted-foreground">Deixe nossa IA sugerir descrições e categorias para seus eventos em segundos.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">© 2024 InstiCal. Todos os direitos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">Termos de Serviço</Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">Privacidade</Link>
        </nav>
      </footer>
    </div>
  );
}
