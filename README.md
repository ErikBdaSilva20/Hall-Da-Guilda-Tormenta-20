# 🏰 Guild Hall

> **Uma aplicação web inspirada em universos medievais de RPG, criada para demonstrar como UX, UI, Motion Design, Sound Design e Arquitetura podem transformar um CRUD em uma experiência memorável.**

---

## 📖 Sobre o Projeto

**Guild Hall** nasceu com um objetivo simples:

> **Fazer com que o usuário nunca sinta que está utilizando um CRUD.**
> **Ajudar o nosso grupo a controlar moedas DG, e itens durante as sessões de rpg de forma organizada**

Embora possua funcionalidades comuns de uma aplicação web (perfil, loja, histórico, leilão, inventário, etc.), toda a experiência é construída para transmitir a sensação de estar visitando uma pequena guilda medieval.

---

## 🎯 Objetivos

Este projeto faz o uso avançado de:

- ⚛️ React
- 📘 TypeScript
- 🎨 UX/UI
- 🧩 Design System
- 🎬 Motion Design
- 🎵 Sound Design
- 🏗 Arquitetura Front-end
- ♻️ Componentização
- 📈 Escalabilidade
- 🧠 Organização de Código
- 📂 Data Driven UI

---

# 🏛 Filosofia

O Guild Hall é guiado por três pilares.

## 🏗 Arquitetura

Toda implementação deve é pensada para crescimento.

O projeto deve evoluir através da adição de conteúdo.

Nunca através da duplicação de código.

---

## ✨ Experiência

Cada tela transmite personalidade.

A ambientação existe para enriquecer a navegação.

Nunca para dificultá-la.

---

## 🎨 Identidade

Todos os componentes pertencem ao mesmo universo.

---

# 📚 Documentação

Toda a documentação do projeto encontra-se em:

```text
/docs
```

## Estrutura

```text
docs/

├── README.md
├── 00-visao.md
├── 01-filosofia.md
├── 02-direcao-artistica.md
├── 03-ambientacao.md
├── 04-rotas.md
├── 05-personagens.md
├── 06-audio.md
├── 07-motion.md
├── 08-design-system.md
├── 09-roadmap.md
└── Manifesto de Arquitetura.md (ler primeiro)
```

---

## 📄 Documentos

| Documento                  | Responsabilidade                                   |
| -------------------------- | -------------------------------------------------- |
| **00 - Visão**             | Objetivo geral do projeto                          |
| **01 - Filosofia**         | Princípios de UX e experiência                     |
| **02 - Direção Artística** | Identidade visual e atmosfera                      |
| **03 - Ambientação**       | Como cada ambiente transmite personalidade         |
| **04 - Rotas**             | Navegação e transições entre páginas               |
| **05 - Personagens**       | Sistema de personagens da interface                |
| **06 - Áudio**             | Música, sons ambientes e feedbacks                 |
| **07 - Motion**            | Motion Design e microinterações                    |
| **08 - Design System**     | Componentes, estados e identidade visual           |
| **09 - Roadmap**           | Planejamento de evolução                           |
| **99 - Manifesto**         | Arquitetura, escalabilidade e padrões obrigatórios |

---

# 📂 Estrutura do Projeto

```text
src/

├── assets/
├── components/
├── hooks/
├── services/
├── configs/
├── animations/
├── audio/
├── contexts/
├── pages/
├── routes/
├── styles/
├── types/
└── utils/
```

---

## 📦 Estrutura das Pastas

### 📁 assets/

Todos os recursos visuais e sonoros.

Exemplos:

- personagens
- músicas
- sons ambientes
- texturas
- ícones
- ilustrações
- vídeos

---

### 🧩 components/

Componentes reutilizáveis.

Todo componente deve seguir o Design System.

---

### 🪝 hooks/

Hooks reutilizáveis.

Toda lógica compartilhada deve ser centralizada aqui.

---

### 🌐 services/

Comunicação com APIs.

Integrações.

Persistência.

---

### ⚙️ configs/

Configuração orientada a dados.

Exemplos:

- personagens
- músicas
- ambientes
- diálogos
- animações
- eventos

Sempre que possível, novos conteúdos devem ser adicionados apenas através dessas configurações.

---

### 🎬 animations/

Animações reutilizáveis.

Motion Design.

Microinterações.

Transições.

---

### 🎵 audio/

Sistema de gerenciamento de áudio.

Categorias.

Volumes.

Transições.

---

### 🌍 contexts/

Estados globais da aplicação.

---

### 🏠 pages/

Cada página representa um ambiente da guilda.

---

### 🧭 routes/

Configuração das rotas.

Proteções.

Transições.

---

### 🎨 styles/

Tema.

Paleta.

Tipografia.

Espaçamentos.

Tokens.

---

### 📝 types/

Interfaces.

Enums.

Tipos compartilhados.

---

### 🔧 utils/

Helpers.

Formatadores.

Conversores.

Funções auxiliares.

---

# 🚀 Tecnologias

> As tecnologias abaixo representam a stack inicial prevista.

- React
- TypeScript
- React Router
- Tailwindcss
- Framer Motion
- Howler.js (áudio)
- Vite
