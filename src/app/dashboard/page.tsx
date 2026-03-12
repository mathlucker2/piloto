"use client";

import { useState, useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, isWithinInterval, parseISO, startOfDay, endOfDay } from "date-fns";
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
  MapPin,
  Pencil,
  Trash2,
  FileText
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
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { aiEventDetailAssistant } from "@/ai/flows/ai-event-detail-assistant";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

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
      category: "Reunião",
      location: "Sala de Reuniões 1"
    },
    {
      id: "2",
      title: "Workshop de Inovação",
      date: new Date(new Date().setDate(new Date().getDate() + 2)),
      time: "09:00",
      description: "Exploração de novas tecnologias aplicadas.",
      category: "Workshop",
      location: "Laboratório de TI"
    }
  ]);

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { toast } = useToast();

  // Form State for Event
  const [formData, setFormData] = useState({
    title: "",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:00",
    description: "",
    location: "",
    category: "Geral"
  });

  // Report Filter State
  const [reportFilter, setReportFilter] = useState({
    start: format(startOfMonth(new Date()), "yyyy-MM-dd"),
    end: format(endOfMonth(new Date()), "yyyy-MM-dd")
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

  const handleOpenAddModal = () => {
    setEditingEvent(null);
    setFormData({
      title: "",
      date: format(new Date(), "yyyy-MM-dd"),
      time: "10:00",
      description: "",
      location: "",
      category: "Geral"
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (event: CalendarEvent) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      date: format(event.date, "yyyy-MM-dd"),
      time: event.time || "10:00",
      description: event.description,
      location: event.location || "",
      category: event.category || "Geral"
    });
    setIsModalOpen(true);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
    toast({
      title: "Evento Removido",
      description: "O evento foi excluído do seu calendário.",
      variant: "destructive"
    });
  };

  const handleSaveEvent = () => {
    if (!formData.title) {
      toast({
        title: "Campo obrigatório",
        description: "O título do evento é necessário.",
        variant: "destructive"
      });
      return;
    }

    if (editingEvent) {
      setEvents(events.map(e => e.id === editingEvent.id ? {
        ...e,
        title: formData.title,
        date: parseISO(formData.date),
        time: formData.time,
        description: formData.description,
        location: formData.location,
        category: formData.category
      } : e));
      toast({
        title: "Evento Atualizado!",
        description: "As alterações foram salvas com sucesso.",
      });
    } else {
      const newEvent: CalendarEvent = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        date: parseISO(formData.date),
        time: formData.time,
        description: formData.description,
        location: formData.location,
        category: formData.category
      };
      setEvents([...events, newEvent]);
      toast({
        title: "Evento Criado!",
        description: `O evento "${newEvent.title}" foi adicionado.`,
      });
    }

    setIsModalOpen(false);
  };

  const handleAiAssist = async () => {
    if (!formData.title) {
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
        eventName: formData.title,
        eventDate: formData.date,
        eventTime: formData.time,
        initialDescription: formData.description
      });

      setFormData(prev => ({
        ...prev,
        description: suggestions.suggestedDescription
      }));

      toast({
        title: "Sugestões Geradas!",
        description: "A IA preencheu a descrição baseada no título.",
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

  // Filtragem de eventos para o relatório baseado no período selecionado
  const filteredReportEvents = useMemo(() => {
    const start = startOfDay(parseISO(reportFilter.start));
    const end = endOfDay(parseISO(reportFilter.end));
    
    return events
      .filter(event => isWithinInterval(event.date, { start, end }))
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [events, reportFilter]);

  const handleConfirmPrint = () => {
    setIsReportModalOpen(false);
    // Pequeno delay para garantir que o modal fechou antes de abrir a tela de impressão
    setTimeout(() => {
      window.print();
      toast({
        title: "Relatório Gerado",
        description: `Relatório do período ${format(parseISO(reportFilter.start), "dd/MM")} até ${format(parseISO(reportFilter.end), "dd/MM")} preparado.`,
      });
    }, 300);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="no-print flex items-center gap-1 bg-muted/50 p-1 rounded-lg">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handlePrevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 px-3 text-xs font-semibold" onClick={() => setCurrentDate(new Date())}>
              Hoje
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleNextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight font-headline capitalize">
              {format(currentDate, "MMMM yyyy", { locale: ptBR })}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3 no-print">
          {/* Relatório com Filtro */}
          <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Relatório PDF
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Configurar Relatório</DialogTitle>
                <DialogDescription>
                  Selecione o período dos eventos que deseja incluir no relatório PDF.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="report-start">Data de Início</Label>
                    <Input 
                      id="report-start" 
                      type="date" 
                      value={reportFilter.start}
                      onChange={(e) => setReportFilter({...reportFilter, start: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="report-end">Data de Fim</Label>
                    <Input 
                      id="report-end" 
                      type="date" 
                      value={reportFilter.end}
                      onChange={(e) => setReportFilter({...reportFilter, end: e.target.value})}
                    />
                  </div>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg text-xs text-muted-foreground flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  <span>{filteredReportEvents.length} eventos encontrados no período selecionado.</span>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsReportModalOpen(false)}>Cancelar</Button>
                <Button onClick={handleConfirmPrint} disabled={filteredReportEvents.length === 0}>
                  Gerar Relatório
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button size="sm" onClick={handleOpenAddModal} className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" />
            Novo Agendamento
          </Button>

          {/* Event Modal */}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{editingEvent ? "Editar Evento" : "Adicionar Novo Evento"}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Título do Evento</Label>
                  <Input 
                    id="title" 
                    placeholder="Ex: Reunião de Diretoria" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="date">Data</Label>
                    <Input 
                      id="date" 
                      type="date" 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time">Hora</Label>
                    <Input 
                      id="time" 
                      type="time" 
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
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
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Localização / Link</Label>
                  <Input 
                    id="location" 
                    placeholder="Sala 4B ou Link do Zoom" 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                <Button onClick={handleSaveEvent}>{editingEvent ? "Salvar Alterações" : "Criar Evento"}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="overflow-hidden border-none shadow-xl bg-card transition-colors">
        {/* Header de Dias da Semana Centralizado via Grid - Alinhamento Perfeito */}
        <div className="grid grid-cols-7 border-b bg-muted/30 text-xs font-bold text-muted-foreground no-print">
          {["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"].map((day) => (
            <div key={day} className="py-3 text-center border-r last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        <div className="calendar-grid bg-border/20 gap-[1px]">
          {calendarDays.map((day, idx) => {
            const dayEvents = events.filter((e) => isSameDay(e.date, day));
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, currentDate);

            return (
              <div 
                key={day.toString()} 
                className={`bg-card p-2 min-h-[140px] transition-colors hover:bg-muted/10 ${!isCurrentMonth ? 'opacity-40' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`
                    text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
                    ${isToday ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground'}
                  `}>
                    {format(day, "d")}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {dayEvents.slice(0, 3).map((event) => (
                    <div 
                      key={event.id}
                      className="group relative text-xs p-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-all border-l-4 border-primary"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex flex-col text-primary overflow-hidden">
                          <span className="font-bold truncate pr-4">{event.title}</span>
                          {event.time && <span className="text-[10px] opacity-70">{event.time}</span>}
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-5 w-5 p-0 absolute right-0.5 top-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreVertical className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="text-xs">
                            <DropdownMenuItem onClick={() => handleOpenEditModal(event)} className="gap-2">
                              <Pencil className="h-3 w-3" /> Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDeleteEvent(event.id)} className="gap-2 text-destructive">
                              <Trash2 className="h-3 w-3" /> Excluir
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
            <p className="text-gray-500">Período: {format(parseISO(reportFilter.start), "dd/MM/yyyy")} até {format(parseISO(reportFilter.end), "dd/MM/yyyy")}</p>
          </div>
          <CalendarIcon className="h-12 w-12 text-blue-700" />
        </div>
        
        <div className="space-y-6">
          {filteredReportEvents.length > 0 ? (
            filteredReportEvents.map(event => (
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
            ))
          ) : (
            <div className="text-center p-12 text-gray-400">
              Nenhum evento encontrado no período selecionado.
            </div>
          )}
        </div>
        
        <div className="mt-12 text-center text-xs text-gray-400">
          Gerado automaticamente pelo InstiCal em {format(new Date(), "dd/MM/yyyy HH:mm")}
        </div>
      </div>
    </div>
  );
}
