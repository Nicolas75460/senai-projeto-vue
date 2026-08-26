# senai-projeto-vue

Aplicação web desenvolvida com Vue 3, TypeScript e Vite para o projeto do
segundo semestre do curso de Front-End do SENAI.

## Pré-requisitos

- Node.js `22.18` ou superior (ou `24.12` ou superior)
- npm

Confira as versões instaladas:

```bash
node --version
npm --version
```

## Instalação

Clone o repositório, entre na pasta do projeto e instale as dependências:

```bash
git clone <url-do-repositorio>
cd senai-projeto-vue
npm install
```

## Desenvolvimento

Inicie o servidor local:

```bash
npm run dev
```

Abra no navegador a URL exibida pelo Vite, normalmente
`http://localhost:5173/`. O servidor recarrega automaticamente após alterações
nos arquivos.

Para interromper o servidor, pressione `Ctrl + C` no terminal.

## Rotas disponíveis

- `/` - Página inicial
- `/solucoes` - Soluções
- `/contato` - Formulário de contato

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run build-only` | Gera apenas a versão de produção |
| `npm run type-check` | Executa a verificação de tipos TypeScript/Vue |
| `npm run preview` | Serve localmente o build de produção |

## Estrutura principal

```text
src/
├── assets/          # Estilos e recursos globais
├── components/      # Componentes reutilizáveis
├── composables/     # Lógica reutilizável do Vue
├── router/          # Configuração das rotas
├── services/        # Serviços da aplicação
├── types/           # Tipos TypeScript
└── views/           # Páginas da aplicação
```

## Build de produção

Gere e teste a versão de produção com:

```bash
npm run build
npm run preview
```

O comando `npm run build` executa a checagem de tipos antes de gerar os
arquivos finais na pasta `dist/`.