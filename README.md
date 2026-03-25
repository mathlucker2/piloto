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
└── firebase/           # Lógica central de serviços Firebase
```

## 🛠️ Funcionalidades Principais

1.  **Autenticação**: Fluxo de login institucional.
2.  **Calendário Dinâmico**: Visualização mensal com suporte a eventos múltiplos por dia.
3.  **Gestão de Níveis de Privacidade**: Controle de visibilidade (Presidência, Diretorias, Gerências, Colaboradores, Externo).
4.  **IA Assistente**: Geração automática de descrições detalhadas para eventos usando Genkit.
5.  **Relatórios**: Geração de visualização para impressão (PDF) dos eventos do mês.
6.  **Gestão de Usuários**: Painel administrativo para gerenciar acessos e categorias de conta.

## 🏁 Como Iniciar

1. Instale as dependências: `npm install`
2. Execute o servidor de desenvolvimento: `npm run dev`
3. Acesse em: `http://localhost:9002`

## 💡 Dicas de Deploy (GitHub)

Se você receber o erro `Invalid username or token` ao fazer o `git push`, rode o comando abaixo substituindo `<SEU_TOKEN>` pelo seu **Personal Access Token**:

```bash
git remote set-url origin https://mathlucker2:<SEU_TOKEN>@github.com/mathlucker2/piloto.git
```

---
Desenvolvido com foco em excelência operacional e design institucional para a EMAP.