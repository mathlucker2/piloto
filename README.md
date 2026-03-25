# Calendário EMAP - Gestão Institucional de Eventos

O **Calendário EMAP** é uma plataforma inteligente para o gerenciamento de calendários e eventos organizacionais, projetada para oferecer uma experiência fluida, moderna e assistida por IA.

## 🚀 Arquitetura e Tecnologias

O projeto utiliza uma stack moderna focada em performance, escalabilidade e produtividade:

### Core Framework
- **Next.js 15 (App Router)**: Framework React para renderização híbrida, rotas otimizadas e Server Components.
- **TypeScript**: Tipagem estática para maior segurança e qualidade de código.

### UI & Styling
- **Tailwind CSS**: Estilização baseada em classes utilitárias para design responsivo e customização rápida.
- **ShadCN UI**: Biblioteca de componentes acessíveis e altamente customizáveis construída sobre o Radix UI.
- **Lucide React**: Conjunto de ícones vetoriais modernos e leves.
- **Dark Mode**: Suporte nativo a temas Claro/Escuro via classes do Tailwind e persistência em `localStorage`.

### Inteligência Artificial
- **Firebase Genkit**: Framework para integração de fluxos de IA.
- **Gemini 2.5 Flash**: Modelo de linguagem utilizado para o "Assistente de Eventos", que sugere descrições e detalhes com base no contexto do usuário.

### Gerenciamento de Dados (Mock/Firebase)
- **Firebase SDK**: Preparado para integração com Firestore (banco de dados NoSQL) e Authentication.
- **Date-fns**: Biblioteca robusta para manipulação e formatação de datas em português.

## 📂 Estrutura de Pastas

```text
src/
├── ai/                 # Configurações e Fluxos do Genkit (IA)
├── app/                # Rotas e Layouts do Next.js (App Router)
│   ├── dashboard/      # Painel administrativo e calendário
│   └── login/          # Tela de autenticação
├── components/         # Componentes React reutilizáveis
│   └── ui/             # Componentes ShadCN (botões, inputs, etc.)
├── hooks/              # Custom Hooks (toast, mobile detection)
├── lib/                # Utilitários, configurações do Firebase e imagens
└── firebase/           # (Futuro) Lógica central de serviços Firebase
```

## 🛠️ Funcionalidades Principais

1.  **Autenticação**: Fluxo de login institucional (atualmente simulado).
2.  **Calendário Dinâmico**: Visualização mensal com suporte a eventos múltiplos por dia.
3.  **CRUD de Eventos**: Criação, edição e exclusão de compromissos com interface intuitiva.
4.  **IA Assistente**: Geração automática de descrições detalhadas para eventos usando Genkit.
5.  **Notificações**: Resumo diário de atividades no cabeçalho do sistema.
6.  **Relatórios**: Geração de visualização para impressão (PDF) dos eventos do mês.
7.  **Acessibilidade**: Temas Dark/Light e design focado em usabilidade.

## 🏁 Como Iniciar

1. Instale as dependências: `npm install`
2. Execute o servidor de desenvolvimento: `npm run dev`
3. Acesse em: `http://localhost:9002`

---
Desenvolvido com foco em excelência operacional e design institucional.
