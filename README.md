# Landing Page — Fábrica de Tecnologias Turing

Landing page institucional da Fábrica de Tecnologias Turing (FTT), desenvolvida para apresentar o programa, seus projetos, participantes e formas de contato. A navegação é inteiramente baseada em scroll dentro de uma única página, sem redirecionamentos externos.

## Design

O projeto de interface foi criado no Figma e está disponível no link abaixo:

[Acessar projeto no Figma](https://www.figma.com/design/x9jIhsUrv8cMUPbGU2R7Ee/FTT-LANDPAGE?node-id=611-3264&p=f&t=WC4nu7nuj0de0gUB-0)


## Tecnologias utilizadas

- **React 19** — biblioteca principal para construção da interface
- **TypeScript** — tipagem estática para maior segurança e manutenibilidade
- **Vite** — bundler e servidor de desenvolvimento
- **Tailwind CSS** — estilização utilitária
- **Motion (Framer Motion)** — animações e transições de componentes
- **React Router** — estrutura de rotas (single-page, scroll-based)
- **Lucide React** — ícones

## Estrutura do projeto
```
src/
  app/
    components/      # Componentes reutilizáveis (Header, Footer, Hero, etc.)
    pages/           # Páginas da aplicação
    routes.tsx        # Configuração de rotas
    Root.tsx          # Layout raiz
  styles/            # Arquivos de estilo globais
  assets/            # Imagens e recursos estáticos
```
## Como executar

**Requisitos:** Node.js 18 ou superior.

**1. Instalar dependências**

```bash
npm install
```

**2. Iniciar o servidor de desenvolvimento**

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`.

**3. Build para produção**

```bash
npm run build
```
Os arquivos otimizados serão gerados na pasta `dist/`.

## Sobre o projeto

A Fábrica de Tecnologias Turing é um programa da UniEVANGELICA que conecta alunos de cursos de tecnologia a empresas parceiras para o desenvolvimento de projetos reais de software. Esta landing page tem como objetivo apresentar o programa institucionalmente, exibir projetos desenvolvidos e captar novos participantes — tanto alunos quanto empresas interessadas em solicitar projetos.