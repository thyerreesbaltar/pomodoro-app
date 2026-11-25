# foco. — Timer Pomodoro

> **"Um passo de cada vez. Encontre seu ritmo. O resto pode esperar."**

O **foco.** é uma aplicação web de gerenciamento de tempo baseada na técnica Pomodoro, projetada com uma estética minimalista, serena e livre de distrações. Construída com **Angular 22**, **Tailwind CSS 4** e **Web Audio API**, a aplicação oferece controle completo de ciclos de foco, durações personalizáveis e alarmes sonoros sintetizados em tempo real diretamente no navegador.

---

## ✨ Funcionalidades

- **3 Modos de Tempo**:
  - **Pomodoro** (padrão: `25 min`) — *hora de focar*
  - **Pausa Curta** (padrão: `5 min`) — *respire um pouco*
  - **Pausa Longa** (padrão: `15 min`) — *recarregue as energias*
- **Progressão Automática de Ciclos**: Alterna automaticamente entre sessões de foco e pausas curtas, acionando uma pausa longa a cada 4 ciclos concluídos (`01 / 04` a `04 / 04`).
- **Durações Personalizáveis**: Ajuste a duração de cada modo entre `1` e `120` minutos através do modal de configurações.
- **Alarmes Sintetizados com Web Audio API**: Sons gerados nativamente sem dependência de arquivos de áudio externos, com opção de pré-visualização (*Testar som*):
  - 🔔 **Sino Zen** — Acorde suave e relaxante
  - ✨ **Carrilhão Cristal** — Notas agudas luminosas
  - 🎶 **Marimba Quente** — Toque acústico acolhedor
  - ⌚ **Bipe Clássico** — Alarme digital de pulso
  - 🔕 **Silencioso** — Apenas aviso visual
- **Feedback Visual & Dinâmico**:
  - Anel de progresso circular contínuo (`360°`).
  - Atualização em tempo real do título da aba do navegador (`MM:SS — Foco — seu timer Pomodoro`).
  - Contador de ciclos concluídos no cabeçalho.
- **Acessibilidade & UX**: Fechamento de modal via tecla `Escape` ou clique no backdrop, atributos ARIA semânticos e controles de formulário acessíveis.

---

## 🛠️ Tecnologias e Arquitetura

- **[Angular 22](https://angular.dev/)**:
  - Componentes Standalone e `ChangeDetectionStrategy.OnPush`.
  - Gerenciamento de estado reativo com **Angular Signals** (`signal`, `computed`, `effect`).
- **[Tailwind CSS 4](https://tailwindcss.com/) + Arquitetura SMACSS**:
  - Estilos organizados modularmente em `base`, `layout`, `module`, `state` e `theme`.
- **Web Audio API**: Síntese de áudio procedural com osciladores (`sine`, `triangle`, `square`) e envelopes de ganho exponenciais.
- **[Vitest](https://vitest.dev/)**: Testes unitários rápidos para componentes e serviços.
- **TypeScript 6**: Tipagem estrita em toda a aplicação.

---

## 📂 Estrutura do Projeto

```text
src/
├── app/
│   ├── features/
│   │   └── pomodoro/
│   │       ├── components/
│   │       │   ├── pomodoro-header/          # Cabeçalho e contador de sessões
│   │       │   ├── pomodoro-timer-card/      # Card principal, anel de progresso e controles
│   │       │   ├── pomodoro-settings-modal/  # Modal de ajuste de tempo e som do alarme
│   │       │   └── pomodoro-footer/          # Rodapé minimalista
│   │       ├── models/
│   │       │   └── pomodoro.model.ts         # Tipos, modos e configurações de áudio
│   │       ├── pages/
│   │       │   └── pomodoro-page.component.* # Página principal do timer
│   │       └── services/
│   │           ├── pomodoro.service.ts       # Estado reativo (Signals) e lógica do timer
│   │           └── pomodoro-alarm.service.ts # Síntese sonora via Web Audio API
│   └── shared/
│       └── components/
│           └── icon/                         # Componente compartilhado de ícones SVG
└── styles/                                   # Arquitetura CSS (SMACSS: base, layout, module, state, theme)
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** (versão 20+ recomendada)
- **npm** (gerenciador de pacotes configurado: `npm@11+`)

### Instalação

1. Clone o repositório e acesse a pasta da aplicação:
   ```bash
   cd pomodoro-app
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

### Servidor de Desenvolvimento

Execute o servidor local:

```bash
npm start
# ou
ng serve
```

Acesse `http://localhost:4200/` no navegador. A aplicação será recarregada automaticamente ao salvar alterações nos arquivos de origem.

---

## 🧪 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm start` | Inicia o servidor de desenvolvimento em `http://localhost:4200/` |
| `npm run build` | Compila a aplicação para produção no diretório `dist/` |
| `npm run watch` | Compila continuamente em modo de desenvolvimento |
| `npm test` | Executa a suíte de testes unitários com **Vitest** |

---

## 📄 Licença

Este projeto é de uso livre para estudos e produtividade pessoal.
