# 📋 Aplicação de Tarefas com React

Um aplicativo completo de gerenciamento de tarefas (To-Do List) desenvolvido com React, utilizando React Router, Context API, Hooks e localStorage para persistência de dados.

## 🎯 Funcionalidades

- ✅ **Criar Tarefas** - Adicione novas tarefas com título, descrição e nível de prioridade
- ✏️ **Editar Tarefas** - Modifique tarefas existentes a qualquer momento
- 🗑️ **Deletar Tarefas** - Remova tarefas que não são mais necessárias
- 🔍 **Visualizar Tarefas** - Veja todas as tarefas em um layout responsivo com cards
- 🎨 **Prioridades** - Organize tarefas por nível de prioridade (Baixa, Média, Alta)
- 💾 **Persistência** - Todas as tarefas são salvas automaticamente no localStorage
- 🧭 **Navegação** - Múltiplas páginas com React Router

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   ├── Navigation.jsx        # Componente de navegação
│   ├── Navigation.css
│   ├── TaskForm.jsx          # Formulário para criar/editar tarefas
│   ├── TaskForm.css
│   ├── TaskList.jsx          # Lista de tarefas
│   └── TaskList.css
├── context/
│   └── TaskContext.jsx       # Context API para gerenciamento de estado
├── pages/
│   ├── Home.jsx              # Página inicial (lista de tarefas)
│   ├── Home.css
│   ├── AddTask.jsx           # Página para adicionar tarefa
│   ├── AddTask.css
│   ├── EditTask.jsx          # Página para editar tarefa
│   └── EditTask.css
├── App.jsx                   # Componente principal com rotas
├── App.css
├── main.jsx
└── index.css
```

## 🚀 Como Usar

### 1. Instalação

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/aplicacao-de-tarefas.git

# Entrar no diretório
cd aplicacao-de-tarefas

# Instalar dependências
npm install
```

### 2. Executar a Aplicação

```bash
# Iniciar o servidor de desenvolvimento
npm run dev
```

A aplicação será aberta em `http://localhost:5173`

### 3. Build para Produção

```bash
npm run build
```

### 4. Visualizar Build

```bash
npm run preview
```

## 📚 Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para UI
- **React Router v6** - Roteamento entre páginas
- **Context API** - Gerenciamento de estado global
- **Vite** - Build tool e servidor de desenvolvimento
- **CSS3** - Estilização responsiva
- **localStorage** - Persistência de dados local

## 🎨 Funcionalidades Detalhadas

### Context API (TaskContext)

O `TaskContext` gerencia todo o estado global das tarefas:

```javascript
- addTask(task) - Adiciona uma nova tarefa
- removeTask(taskId) - Remove uma tarefa
- editTask(taskId, updatedTask) - Atualiza uma tarefa
- getTaskById(taskId) - Busca uma tarefa por ID
```

### Rotas

- **`/`** - Home (lista de tarefas)
- **`/add-task`** - Adicionar nova tarefa
- **`/edit-task/:id`** - Editar tarefa existente

### Estrutura de uma Tarefa

```javascript
{
  id: 1234567890,
  title: "Título da tarefa",
  description: "Descrição opcional",
  priority: "medium", // "low", "medium" ou "high"
  createdAt: "2024-05-07T10:30:00.000Z"
}
```

## 🎯 Requisitos do Projeto (Cumpridos)

- ✅ React Router configurado com múltiplas páginas
- ✅ Context API para gerenciar estado global
- ✅ Hooks useState e useEffect utilizados
- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ localStorage para persistência
- ✅ Componentes bem separados e reutilizáveis
- ✅ Interface responsiva e amigável

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktops
- Tablets
- Smartphones

## 💾 Persistência de Dados

Todas as tarefas são automaticamente salvas no `localStorage` do navegador. Mesmo após fechar a aplicação, as tarefas serão recuperadas ao retornar.

## 🔧 Dicas de Desenvolvimento

1. **Limpar localStorage**: Abra o DevTools (F12) → Application → Local Storage → Limpe os dados
2. **Adicionar mais campos**: Modifique `TaskContext.jsx` e `TaskForm.jsx`
3. **Mudar cores**: Edite as variáveis CSS em `index.css`
4. **Adicionar validações**: Melhore o `TaskForm.jsx`

## 📝 Exemplo de Uso

### Adicionar Tarefa
1. Clique em "+ Adicionar Tarefa"
2. Preencha os dados (título é obrigatório)
3. Clique em "Adicionar Tarefa"
4. Será redirecionado para a home

### Editar Tarefa
1. Na home, clique no botão "✏️ Editar" na tarefa desejada
2. Modifique os dados
3. Clique em "Atualizar Tarefa"

### Deletar Tarefa
1. Na home, clique no botão "🗑️ Deletar"
2. A tarefa será removida imediatamente

## 🐛 Troubleshooting

**As tarefas não estão sendo salvas:**
- Verifique se localStorage está habilitado no navegador
- Abra o DevTools para verificar erros no console

**A rota não funciona:**
- Certifique-se de que `BrowserRouter` está envolvendo toda a aplicação
- Verifique os paths em `App.jsx`

## 🤝 Contribuições

Sinta-se livre para fazer melhorias! Algumas ideias:
- Adicionar filtros por prioridade
- Busca de tarefas
- Categorias/Tags
- Notificações
- Temas escuro/claro

## 📄 Licença

Este projeto é de código aberto para fins educacionais.

## 👤 Autor

**Desenvolvido com ❤️ por [jrmedeiros.dev](mailto:jrmedeiros.dev@gmail.com)**

Desenvolvido como parte do Desafio 2 - Trilha React DevStart

---

