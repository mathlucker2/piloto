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
  Info,
  Shield,
  Filter,
  Layers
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PrivacyLevel = "Presidência" | "Diretorias" | "Gerências" | "Colaboradores" | "Externo";
type Category = "Campanhas" | "Participações" | "Geral";

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  time?: string;
  description: string;
  location?: string;
  category: Category;
  privacyLevel: PrivacyLevel;
}

const PRIVACY_LEVELS: PrivacyLevel[] = ["Presidência", "Diretorias", "Gerências", "Colaboradores", "Externo"];
const CATEGORIES: Category[] = ["Campanhas", "Participações", "Geral"];

export default function DashboardPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: "1",
      title: "Reunião de Planejamento",
      date: new Date(),
      time: "14:00",
      description: "Planejamento trimestral do departamento de TI focado em infraestrutura e segurança de dados.",
      category: "Geral",
      privacyLevel: "Diretorias",
      location: "Sala de Reuniões 1"
    },
    {
      id: "2",
      title: "Lançamento de Campanha",
      date: new Date(new Date().setDate(new Date().getDate() + 2)),
      time: "09:00",
      description: "Apresentação da nova campanha institucional de final de ano.",
      category: "Campanhas",
      privacyLevel: "Colaboradores",
      location: "Auditório Principal"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  // Filtros
  const [filterPrivacy, setFilterPrivacy] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:00",
    description: "",
    location: "",
    category: "Geral" as Category,
    privacyLevel: "Colaboradores" as PrivacyLevel
  });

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

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesPrivacy = filterPrivacy === "all" || event.privacyLevel === filterPrivacy;
      const matchesCategory = filterCategory === "all" || event.category === filterCategory;
      return matchesPrivacy && matchesCategory;
    });
  }, [events, filterPrivacy, filterCategory]);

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
      category: "Geral",
      privacyLevel: "Colaboradores"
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
      category: event.category,
      privacyLevel: event.privacyLevel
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

    const eventData = {
      title: formData.title,
      date: parseISO(formData.date),
      time: formData.time,
      description: formData.description,
      location: formData.location,
      category: formData.category,
      privacyLevel: formData.privacyLevel
    };

    if (editingEvent) {
      setEvents(events.map(e => e.id === editingEvent.id ? { ...e, ...eventData } : e));
      toast({
        title: "Evento Atualizado!",
        description: "As alterações foram salvas com sucesso.",
      });
    } else {
      const newEvent: CalendarEvent = {
        id: Math.random().toString(36).substr(2, 9),
        ...eventData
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

  const filteredReportEvents = useMemo(() => {
    const start = startOfDay(parseISO(reportFilter.start));
    const end = endOfDay(parseISO(reportFilter.end));
    
    return events
      .filter(event => isWithinInterval(event.date, { start, end }))
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [events, reportFilter]);

  const handleConfirmPrint = () => {
    setIsReportModalOpen(false);
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <h1 className="text-3xl font-bold tracking-tight font-headline capitalize min-w-[200px]">
              {format(currentDate, "MMMM yyyy", { locale: ptBR })}
            </h1>
            <div className="no-print flex items-center gap-1 bg-muted/50 p-1 rounded-full border">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handlePrevMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-4 text-xs font-bold uppercase tracking-wider" onClick={() => setCurrentDate(new Date())}>
                Hoje
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleNextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 no-print w-full xl:w-auto xl:justify-end">
            <div className="flex items-center gap-2 bg-card p-1 rounded-xl border shadow-sm">
              <div className="flex items-center px-2 text-muted-foreground">
                <Filter className="h-3.5 w-3.5 mr-1.5" />
                <span className="text-[10px] font-black uppercase tracking-tighter">Filtros</span>
              </div>
              <Select value={filterPrivacy} onValueChange={setFilterPrivacy}>
                <SelectTrigger className="h-8 w-[140px] text-xs border-none bg-transparent focus:ring-0">
                  <SelectValue placeholder="Privacidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Níveis</SelectItem>
                  {PRIVACY_LEVELS.map(level => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="w-px h-4 bg-border" />
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="h-8 w-[140px] text-xs border-none bg-transparent focus:ring-0">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas Categorias</SelectItem>
                  {CATEGORIES.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 rounded-full border-primary/20 hover:border-primary/50">
                    <Download className="h-4 w-4" />
                    Relatório PDF
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Gerar Relatório Periódico</DialogTitle>
                    <DialogDescription>
                      Selecione o intervalo de datas para consolidar os eventos no documento.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="report-start">Início</Label>
                        <Input 
                          id="report-start" 
                          type="date" 
                          value={reportFilter.start}
                          onChange={(e) => setReportFilter({...reportFilter, start: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="report-end">Fim</Label>
                        <Input 
                          id="report-end" 
                          type="date" 
                          value={reportFilter.end}
                          onChange={(e) => setReportFilter({...reportFilter, end: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsReportModalOpen(false)}>Cancelar</Button>
                    <Button onClick={handleConfirmPrint} disabled={filteredReportEvents.length === 0}>
                      Gerar Agora ({filteredReportEvents.length} eventos)
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Button size="sm" onClick={handleOpenAddModal} className="gap-2 rounded-full shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                <Plus className="h-4 w-4" />
                Novo Agendamento
              </Button>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>{editingEvent ? "Editar Detalhes" : "Novo Evento Institucional"}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Título do Evento</Label>
                    <Input 
                      id="title" 
                      placeholder="Ex: Workshop de Segurança Cibernética" 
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

                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Categoria</Label>
                      <Select 
                        value={formData.category} 
                        onValueChange={(v) => setFormData({...formData, category: v as Category})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Privacidade</Label>
                      <Select 
                        value={formData.privacyLevel} 
                        onValueChange={(v) => setFormData({...formData, privacyLevel: v as PrivacyLevel})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {PRIVACY_LEVELS.map(level => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="description">Descrição Detalhada</Label>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 text-primary hover:text-primary hover:bg-primary/10 gap-2 font-bold"
                        onClick={handleAiAssist}
                        disabled={isAiLoading}
                      >
                        <Sparkles className={`h-4 w-4 ${isAiLoading ? 'animate-pulse text-accent' : ''}`} />
                        IA Assistente
                      </Button>
                    </div>
                    <Textarea 
                      id="description" 
                      placeholder="Descreva os objetivos e pauta..." 
                      className="min-h-[120px] resize-none"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="location">Local / Sala / Link</Label>
                    <Input 
                      id="location" 
                      placeholder="Auditório Principal ou Sala Virtual" 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                  <Button onClick={handleSaveEvent} className="font-bold">{editingEvent ? "Salvar Alterações" : "Criar Evento"}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Card className="overflow-hidden border-2 shadow-2xl bg-card/50 backdrop-blur-sm transition-colors ring-1 ring-white/5">
          <div className="grid grid-cols-7 border-b bg-muted/30 text-[10px] sm:text-xs font-black text-muted-foreground no-print tracking-[0.2em] uppercase">
            {["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"].map((day) => (
              <div key={day} className="py-4 text-center border-r last:border-0 border-border/40">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 bg-white/5 gap-px no-print">
            {calendarDays.map((day) => {
              const dayEvents = filteredEvents.filter((e) => isSameDay(e.date, day));
              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, currentDate);

              return (
                <div 
                  key={day.toString()} 
                  className={`
                    bg-card p-2 min-h-[120px] sm:min-h-[150px] transition-all relative group/day
                    ${!isCurrentMonth ? 'opacity-30 bg-muted/20 grayscale-[0.5]' : ''}
                    border-r border-b border-border/40 last:border-r-0
                  `}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`
                      text-xs sm:text-sm font-black w-8 h-8 flex items-center justify-center rounded-full transition-all
                      ${isToday ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/40 scale-110 z-10' : 'text-muted-foreground group-hover/day:text-foreground'}
                    `}>
                      {format(day, "d")}
                    </span>
                    {dayEvents.length > 0 && isCurrentMonth && (
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse sm:hidden" />
                    )}
                  </div>
                  <div className="space-y-1.5 relative">
                    {dayEvents.slice(0, 3).map((event) => (
                      <Tooltip key={event.id}>
                        <TooltipTrigger asChild>
                          <div 
                            className="group relative text-[10px] sm:text-xs p-2 rounded-lg bg-primary/5 hover:bg-primary/15 transition-all border-l-2 border-primary ring-1 ring-white/5 cursor-help"
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex flex-col text-foreground overflow-hidden">
                                <span className="font-bold truncate pr-3">{event.title}</span>
                                {event.time && <span className="text-[10px] text-primary font-medium">{event.time}</span>}
                              </div>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-6 w-6 p-0 absolute right-1 top-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreVertical className="h-3 w-3" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => handleOpenEditModal(event)} className="gap-2">
                                    <Pencil className="h-4 w-4" /> Editar
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleDeleteEvent(event.id)} className="gap-2 text-destructive">
                                    <Trash2 className="h-4 w-4" /> Excluir
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="w-72 p-0 overflow-hidden border-2 shadow-2xl">
                          <div className="bg-primary p-3 text-primary-foreground">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <Info className="h-4 w-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">{event.category}</span>
                              </div>
                              <Badge variant="outline" className="text-[8px] bg-white/10 border-white/20 text-white py-0 h-4">
                                <Shield className="h-2 w-2 mr-1" />
                                {event.privacyLevel}
                              </Badge>
                            </div>
                            <h4 className="font-bold leading-tight">{event.title}</h4>
                          </div>
                          <div className="p-4 space-y-3 bg-card text-foreground">
                            <div className="flex flex-col gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                              {event.time && (
                                <div className="flex items-center gap-2">
                                  <Clock className="h-3 w-3 text-primary" />
                                  {event.time}
                                </div>
                              )}
                              {event.location && (
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-3 w-3 text-primary" />
                                  {event.location}
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <Layers className="h-3 w-3 text-primary" />
                                Visibilidade: {event.privacyLevel}
                              </div>
                            </div>
                            <div className="text-xs leading-relaxed text-foreground border-t pt-3 border-border/50">
                              {event.description}
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-[9px] sm:text-[10px] text-muted-foreground pl-1 font-bold italic">
                        + {dayEvents.length - 3} outros
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="hidden print-only p-8 bg-white text-black font-body">
          <div className="flex justify-between items-center mb-10 border-b-2 border-blue-600 pb-6">
            <div>
              <h1 className="text-4xl font-black text-blue-700 uppercase tracking-tighter">Calendário EMAP</h1>
              <p className="text-gray-600 font-bold uppercase text-xs tracking-widest mt-1">Relatório Institucional de Eventos</p>
              <p className="text-gray-500 mt-4 font-medium">Período: {format(parseISO(reportFilter.start), "dd/MM/yyyy")} — {format(parseISO(reportFilter.end), "dd/MM/yyyy")}</p>
            </div>
            <CalendarIcon className="h-16 w-16 text-blue-700 opacity-20" />
          </div>
          
          <div className="space-y-6">
            {filteredReportEvents.length > 0 ? (
              filteredReportEvents.map(event => (
                <div key={event.id} className="border-l-4 border-blue-600 pl-6 py-4 page-break-inside-avoid">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-2xl font-black text-gray-900">{event.title}</h3>
                    <div className="flex gap-2 items-center">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-gray-100 rounded text-gray-600 uppercase tracking-widest">{event.privacyLevel}</span>
                      <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">{event.category}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-6 text-sm font-bold text-gray-500 mb-4 uppercase">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4" />
                      {format(event.date, "dd 'de' MMMM, yyyy", { locale: ptBR })}
                    </div>
                    {event.time && (
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {event.time}
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                    )}
                  </div>
                  <p className="text-gray-700 leading-relaxed text-justify border-t pt-4 border-gray-100">{event.description}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-20 text-gray-400 font-bold uppercase tracking-widest">
                Nenhum registro encontrado para este período.
              </div>
            )}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
