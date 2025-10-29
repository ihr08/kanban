# Kanban Component

A reusable, customizable Kanban board component built with React, TypeScript, and Tailwind CSS. This component provides drag-and-drop functionality for managing tasks across different columns.

## Features

- 🏗️ **Modular Architecture**: Built with reusable components and hooks
- 🎨 **Customizable Styling**: Uses Tailwind CSS for easy customization
- 🖱️ **Drag & Drop**: Smooth drag-and-drop functionality using react-beautiful-dnd
- 📱 **Responsive Design**: Works well on different screen sizes
- 🔧 **TypeScript Support**: Fully typed for better development experience
- 📚 **Storybook Integration**: Interactive component documentation
- 🎯 **Accessible**: Built with accessibility in mind

## Installation

```bash
npm install kanban-component
```

## Quick Start

```tsx
import { KanbanBoard } from 'kanban-component';
import 'kanban-component/dist/styles.css';

const columns = [
  {
    id: 'todo',
    title: 'To Do',
    tasks: [
      {
        id: 'task-1',
        title: 'Design new landing page',
        description: 'Create wireframes and mockups',
        priority: 'high',
        assignee: 'John Doe',
        dueDate: new Date('2024-02-15'),
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    tasks: [],
  },
  {
    id: 'done',
    title: 'Done',
    tasks: [],
  },
];

function App() {
  const handleTaskMove = (taskId, sourceColumnId, destinationColumnId, destinationIndex) => {
    // Handle task movement logic
    console.log('Task moved:', { taskId, sourceColumnId, destinationColumnId, destinationIndex });
  };

  return (
    <KanbanBoard
      columns={columns}
      onTaskMove={handleTaskMove}
      onTaskCreate={(columnId, task) => console.log('Task created:', columnId, task)}
      onTaskUpdate={(taskId, updates) => console.log('Task updated:', taskId, updates)}
      onTaskDelete={(taskId) => console.log('Task deleted:', taskId)}
    />
  );
}
```

## API Reference

### KanbanBoard Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `columns` | `Column[]` | Yes | Array of column objects |
| `onTaskMove` | `(taskId: string, sourceColumnId: string, destinationColumnId: string, destinationIndex: number) => void` | No | Called when a task is moved |
| `onTaskCreate` | `(columnId: string, task: Omit<Task, 'id'>) => void` | No | Called when a new task is created |
| `onTaskUpdate` | `(taskId: string, updates: Partial<Task>) => void` | No | Called when a task is updated |
| `onTaskDelete` | `(taskId: string) => void` | No | Called when a task is deleted |
| `onColumnCreate` | `(column: Omit<Column, 'id' | 'tasks'>) => void` | No | Called when a new column is created |
| `onColumnUpdate` | `(columnId: string, updates: Partial<Column>) => void` | No | Called when a column is updated |
| `onColumnDelete` | `(columnId: string) => void` | No | Called when a column is deleted |

### Task Interface

```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  assignee?: string;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: Date;
}
```

### Column Interface

```typescript
interface Column {
  id: string;
  title: string;
  tasks: Task[];
}
```

## Development

### Prerequisites

- Node.js 16+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/kanban-component.git
cd kanban-component
```

2. Install dependencies:
```bash
npm install
```

3. Start Storybook for development:
```bash
npm run dev
```

4. Build the component:
```bash
npm run build
```

### Project Structure

```
src/
├── components/
│   ├── KanbanBoard/
│   │   ├── KanbanBoard.tsx          # Main component
│   │   ├── KanbanBoard.stories.tsx  # Storybook stories
│   │   ├── KanbanBoard.types.ts     # TypeScript interfaces
│   │   ├── KanbanColumn.tsx         # Column component
│   │   ├── KanbanCard.tsx           # Task card component
│   │   └── TaskModal.tsx            # Task creation/editing modal
│   └── primitives/                  # Reusable UI components
│       ├── Button.tsx
│       ├── Modal.tsx
│       └── Avatar.tsx
├── hooks/
│   ├── useDragAndDrop.ts            # Drag and drop logic
│   └── useKanbanBoard.ts            # Board state management
├── utils/
│   ├── task.utils.ts                # Task utility functions
│   └── column.utils.ts              # Column utility functions
└── styles/
    └── globals.css                  # Global styles
```

## Customization

### Styling

The component uses Tailwind CSS classes for styling. You can customize the appearance by:

1. Modifying the Tailwind configuration
2. Overriding CSS classes
3. Using CSS custom properties

### Extending Functionality

You can extend the component by:

- Adding custom task fields
- Implementing custom drag-and-drop behavior
- Adding keyboard shortcuts
- Integrating with external APIs

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Submit a pull request

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.
