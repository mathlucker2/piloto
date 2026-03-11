
"use client";

import { useState, useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Download,
  Calendar as CalendarIcon,
  Sparkles,
  MoreVertical,
  Clock,
  MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { aiEventDetailAssistant } from "@/ai/flows/ai-event-detail-assistant";

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  time?: string;
  description: string;
  location?: string;
  category?: string;
}

export default function DashboardPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: "1",
      title: "Reunião de Planejamento",
      date: new Date(),
      time: "14:00",
      description: "Planejamento trimestral do departamento de TI.",
      category: "Reunião"
    },
    {
      id: "2",
      title: "Workshop de Inovação",
      date: new Date(new Date().setDate(new Date().getDate() + 2)),
      time: "09:00",
      description: "Exploração de novas tecnologias aplicadas.",
      category: "Workshop"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { toast } = useToast();

  // Form State
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:00",
    description: "",
    location: "",
  });

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { locale: ptBR });
  const calendarEnd = endOfWeek(monthEnd, { locale: ptBR });

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

  const handleAddEvent = () => {
    const event: CalendarEvent = {
      id: Math.random().toString(36).substr(2, 9),
      title: newEvent.title,
      date: new Date(newEvent.date),
      time: newEvent.time,
      description: newEvent.description,
      location: newEvent.location
    };

    setEvents([...events, event]);
    setIsModalOpen(false);
    setNewEvent({ title: "", date: format(new Date(), "yyyy-MM-dd"), time: "10:00", description: "", location: "" });
    
    toast({
      title: "Evento Criado!",
      description: `O evento "${event.title}" foi adicionado ao seu calendário.`,
    });
  };

  const handleAiAssist = async () => {
    if (!newEvent.title) {
      toast({
        title: "Título necessário",
        description: "Por favor, insira um título para que a IA possa gerar sugestões.",
        variant: "destructive"
      });
      return;
    }

    setIsAiLoading(true);
    try {
      const suggestions = await aiEventDetailAssistant({
        eventName: newEvent.title,
        eventDate: newEvent.date,
        eventTime: newEvent.time,
        initialDescription: newEvent.description
      });

      setNewEvent(prev => ({
        ...prev,
        description: suggestions.suggestedDescription
      }));

      toast({
        title: "Sugestões Geradas!",
        description: "A IA preencheu os detalhes baseada no seu título.",
      });
    } catch (error) {
      toast({
        title: "Erro na IA",
        description: "Não foi possível gerar sugestões no momento.",
        variant: "destructive"
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleDownloadReport = () => {
    // In a real app, this would use jspdf or a server action.
    // For now, we use browser print styled for report
    window.print();
    toast({
      title: "Relatório Gerado",
      description: "O relatório mensal está sendo preparado para download.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline capitalize">
            {format(currentDate, "MMMM yyyy", { locale: ptBR })}
          </h1>
          <p className="text-muted-foreground">Gerencie seus eventos institucionais deste mês.</p>
        </div>
        <div className="flex items-center gap-3 no-print">
          <Button variant="outline" size="sm" onClick={handleDownloadReport} className="gap-2">
            <Download className="h-4 w-4" />
            Relatório PDF
          </Button>
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2 shadow-lg shadow-primary/20">
                <Plus className="h-4 w-4" />
                Novo Agendamento
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Adicionar Novo Evento</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Título do Evento</Label>
                  <Input 
                    id="title" 
                    placeholder="Ex: Reunião de Diretoria" 
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="date">Data</Label>
                    <Input 
                      id="date" 
                      type="date" 
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time">Hora</Label>
                    <Input 
                      id="time" 
                      type="time" 
                      value={newEvent.time}
                      onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="description">Descrição</Label>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 text-primary hover:text-primary hover:bg-primary/10 gap-2"
                      onClick={handleAiAssist}
                      disabled={isAiLoading}
                    >
                      <Sparkles className={`h-4 w-4 ${isAiLoading ? 'animate-pulse' : ''}`} />
                      IA Assistente
                    </Button>
                  </div>
                  <Textarea 
                    id="description" 
                    placeholder="Descreva o propósito do evento..." 
                    className="min-h-[100px]"
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Localização / Link</Label>
                  <Input 
                    id="location" 
                    placeholder="Sala 4B ou Link do Zoom" 
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                <Button onClick={handleAddEvent}>Salvar Evento</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="overflow-hidden border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <div className="p-4 border-b bg-muted/30 flex items-center justify-between no-print">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={handlePrevMonth}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleNextMonth}>
              <ChevronRight className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className="font-medium" onClick={() => setCurrentDate(new Date())}>
              Hoje
            </Button>
          </div>
          <div className="flex gap-4 text-sm font-medium text-muted-foreground">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
              <div key={day} className="w-10 text-center">{day}</div>
            ))}
          </div>
        </div>

        <div className="calendar-grid bg-border/20 gap-[1px]">
          {calendarDays.map((day, idx) => {
            const dayEvents = events.filter((e) => isSameDay(e.date, day));
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, currentDate);

            return (
              <div 
                key={day.toString()} 
                className={`bg-white p-2 min-h-[120px] transition-colors hover:bg-muted/10 ${!isCurrentMonth ? 'opacity-40' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`
                    text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
                    ${isToday ? 'bg-primary text-white shadow-md' : 'text-muted-foreground'}
                  `}>
                    {format(day, "d")}
                  </span>
                </div>
                <div className="space-y-1">
                  {dayEvents.slice(0, 3).map((event) => (
                    <div 
                      key={event.id}
                      className="group relative text-xs p-1.5 rounded-lg bg-primary/5 text-primary-foreground font-medium border-l-4 border-primary truncate hover:bg-primary/10 transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col text-primary">
                        <span className="font-bold truncate">{event.title}</span>
                        {event.time && <span className="text-[10px] opacity-70">{event.time}</span>}
                      </div>
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <span className="text-[10px] text-muted-foreground pl-2 font-medium">
                      + {dayEvents.length - 3} mais
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Printable Report Section - Hidden from Screen */}
      <div className="hidden print-only p-8 bg-white text-black font-body">
        <div className="flex justify-between items-center mb-10 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">Relatório de Eventos - InstiCal</h1>
            <p className="text-gray-500">Mês de {format(currentDate, "MMMM yyyy", { locale: ptBR })}</p>
          </div>
          <CalendarIcon className="h-12 w-12 text-blue-700" />
        </div>
        
        <div className="space-y-6">
          {events
            .filter(e => isSameMonth(e.date, currentDate))
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .map(event => (
              <div key={event.id} className="border p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{event.title}</h3>
                  <Badge variant="outline">{event.category || 'Geral'}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" />
                    {format(event.date, "dd/MM/yyyy")}
                  </div>
                  {event.time && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {event.time}
                    </div>
                  )}
                  {event.location && (
                    <div className="flex items-center gap-2 col-span-2">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{event.description}</p>
              </div>
            ))}
        </div>
        
        <div className="mt-12 text-center text-xs text-gray-400">
          Gerado automaticamente pelo InstiCal em {format(new Date(), "dd/MM/yyyy HH:mm")}
        </div>
      </div>
    </div>
  );
}
