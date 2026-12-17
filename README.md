# 🐾 Adote um Amigo — Sistema de Adoção de Animais

Front-end de uma plataforma de **adoção de animais** desenvolvido com **React**, **React Router** e **Vite** (executado sobre **Node.js**).
A aplicação permite visualizar os animais disponíveis, filtrar o catálogo por espécie e idade, cadastrar novos animais e enviar um formulário de interesse em adoção.

> As requisições ao servidor são **simuladas**: os dados são lidos do arquivo `public/data/animals.json` com um pequeno atraso artificial, e os novos cadastros/pedidos são salvos no `localStorage` do navegador.

---

## ✨ Funcionalidades

| Página | Rota | Descrição |
| --- | --- | --- |
| **Início** | `/` | Destaque dos animais disponíveis para adoção, números da plataforma e atalhos por espécie. |
| **Animais** | `/animais` | Catálogo com busca e filtros por **espécie**, **idade** e disponibilidade (filtros salvos na URL). |
| **Detalhes** | `/animais/:id` | Informações completas de um animal. |
| **Cadastro** | `/cadastro` | Formulário com validação e pré-visualização em tempo real do card do animal. |
| **Adoção** | `/adocao` e `/adocao/:id` | Formulário de interesse em adoção com modal de confirmação e protocolo. |
| **404** | `*` | Página de erro para URLs inexistentes. |

### Experiência do usuário

- Indicadores de **carregamento** (spinner) durante a "requisição" dos dados.
- **Alertas** de sucesso, erro, aviso e informação.
- Mensagens contextuais como **"Nenhum animal encontrado"** e **"Erro ao carregar dados"** (com botão *Tentar novamente*).
- **Tooltips** explicativas em botões e ícones.
- **Modal de confirmação** para ações críticas (envio do pedido de adoção e limpeza do formulário).
- Botões com animação de clique (*ripple*), *hover* e estado de carregamento.
- Layout **responsivo** para desktop, tablet e celular (menu "hambúrguer" em telas pequenas).

---

## 🛠️ Tecnologias

- [Node.js](https://nodejs.org/) (ambiente de execução)
- [React 19](https://react.dev/)
- [React Router DOM 6](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) (servidor de desenvolvimento e build)
- [Oxlint](https://oxc.rs/) (lint)
- CSS puro com variáveis (sem bibliotecas de UI)

---

## 🚀 Instalação e execução

### Pré-requisitos

- **Node.js 20** ou superior ([download](https://nodejs.org/))
- **npm** (já incluído no Node.js)

Verifique as versões instaladas:

```bash
node -v
npm -v
```

### Passo a passo

1. **Clone o repositório** (ou baixe e extraia o `.zip`):

   ```bash
   git clone <url-do-repositorio>
   cd C:\Users\evely\adocao-animais
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

   ### ⚠️ Windows: erro "a execução de scripts foi desabilitada"

No **PowerShell** do Windows, o comando `npm` pode falhar com a mensagem:

```text
npm : O arquivo C:\Program Files\nodejs\npm.ps1 não pode ser carregado porque a execução de scripts foi desabilitada neste sistema.
```

Isso é uma configuração de segurança do Windows, não um problema do projeto. Use a opção abaixo:

Use `npm.cmd` no lugar de `npm`:

  ```powershell
  npm.cmd install
  npm.cmd run dev
  ```

3. **Inicie o servidor de desenvolvimento:**

   ```bash
   npm run dev
   ```

4. **Acesse no navegador:** [http://localhost:5173](http://localhost:5173)

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com *hot reload*. |
| `npm run build` | Gera a versão de produção na pasta `dist/`. |
| `npm run preview` | Serve localmente a versão de produção gerada pelo build. |
| `npm run lint` | Analisa o código em busca de problemas. |

> 💡 Para "zerar" os animais cadastrados e os pedidos de adoção, limpe o `localStorage` do navegador (DevTools → *Application* → *Local Storage*).

---

## 📁 Estrutura de pastas

```
adocao-animais/
├── public/
│   ├── data/
│   │   └── animals.json          # "Banco de dados" simulado
│   └── favicon.svg
├── src/
│   ├── components/               # Componentes reutilizáveis (um por pasta: .jsx + .css)
│   │   ├── Alert/
│   │   ├── AnimalAvatar/
│   │   ├── AnimalCard/
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── ConfirmModal/
│   │   ├── EmptyState/
│   │   ├── Footer/
│   │   ├── FormField/
│   │   ├── Header/
│   │   ├── InfoList/
│   │   ├── Layout/
│   │   ├── Loader/
│   │   ├── PageHeader/
│   │   ├── ScrollToTop/
│   │   ├── SearchBar/
│   │   └── Tooltip/
│   ├── constants/
│   │   └── animalOptions.js      # Espécies, faixas etárias, portes etc.
│   ├── hooks/                    # Hooks personalizados
│   │   ├── useAnimal.js
│   │   ├── useAnimals.js
│   │   └── useDocumentTitle.js
│   ├── pages/                    # Uma pasta por página
│   │   ├── AdoptionPage/
│   │   ├── AnimalDetailsPage/
│   │   ├── AnimalsPage/
│   │   ├── HomePage/
│   │   ├── NotFoundPage/
│   │   └── RegisterAnimalPage/
│   ├── services/
│   │   └── animalService.js      # Simulação das requisições ao servidor
│   ├── styles/
│   │   └── global.css            # Variáveis de tema e estilos globais
│   ├── utils/                    # Funções auxiliares (idade, formatação, validação)
│   ├── App.jsx                   # Definição das rotas
│   └── main.jsx                  # Ponto de entrada (BrowserRouter)
├── index.html
├── package.json
└── vite.config.js
```

---

## 🧩 Componentização

Componentes reutilizados em várias páginas:

| Componente | Onde é usado |
| --- | --- |
| `Button` | Todas as páginas, cards, modal, alertas e barra de busca |
| `AnimalCard` | Início, Animais, Cadastro (pré-visualização) e Adoção |
| `Alert` | Início, Animais, Detalhes, Cadastro e Adoção |
| `Tooltip` | Header, botões, cards, campos de formulário e alertas |
| `Loader` | Início, Animais, Detalhes e Adoção |
| `FormField` | Animais (filtros), Cadastro e Adoção |
| `EmptyState` | Início, Animais e Detalhes |
| `ConfirmModal` | Cadastro e Adoção |
| `PageHeader` | Animais, Cadastro e Adoção |
| `InfoList` | Detalhes e Adoção (resumo do pedido) |
| `AnimalAvatar` / `Badge` | Cards e página de detalhes |
| `Header` / `Footer` | Layout comum a todas as páginas |

---

## 🧭 Navegação e hooks

- **Rotas** declaradas em `src/App.jsx` com `Routes`, `Route` e uma rota de layout (`Outlet`).
- **`useNavigate`**: redireciona após o cadastro, botões "Quero adotar", "Voltar" e seleção do animal na adoção.
- **`useParams`**: lê o `:id` em `/animais/:id` e `/adocao/:id`.
- **`useLocation`**: exibe o caminho inválido na página 404, recebe a mensagem de sucesso após o cadastro e rola a página ao topo a cada troca de rota.
- **`useSearchParams`**: mantém os filtros do catálogo na URL (ex.: `/animais?especie=Gato&idade=filhote`).
- **`NavLink`**: destaca o link ativo no menu.
- **Estado e efeitos**: `useState`, `useEffect`, `useMemo`, `useCallback` e `useId`, além dos hooks personalizados `useAnimals`, `useAnimal` e `useDocumentTitle`.
