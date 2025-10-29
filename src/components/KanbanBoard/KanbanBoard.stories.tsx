// src/components/KanbanBoard/KanbanBoard.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { KanbanBoard } from './KanbanBoard';
import { KanbanColumn, KanbanTask } from './KanbanBoard.types';

const meta: Meta<typeof KanbanBoard> = {
  title: 'Components/KanbanBoard',
  component: KanbanBoard,
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof KanbanBoard>;

const sampleColumns: KanbanColumn[] = [
  { id: 'todo', title: 'To Do', color: '#6b7280', taskIds: ['task-1', 'task-2'], maxTasks: 10 },
  { id: 'in-progress', title: 'In Progress', color: '#3b82f6', taskIds: ['task-3'], maxTasks: 5 },
  { id: 'review', title: 'Review', color: '#f59e0b', taskIds: [], maxTasks: 3 },
  { id: 'done', title: 'Done', color: '#10b981', taskIds: ['task-4', 'task-5'] },
];

const sampleTasks: Record<string, KanbanTask> = {
  'task-1': { id: 'task-1', title: 'Implement drag and drop', description: 'Add D&D functionality', status: 'todo', priority: 'high', assignee: 'John Doe', tags: ['frontend','feature'], createdAt: new Date() },
  'task-2': { id: 'task-2', title: 'Design task modal', description: 'Edit details', status: 'todo', priority: 'medium', assignee: 'Jane Smith', tags: ['design','ui'], createdAt: new Date() },
  'task-3': { id: 'task-3', title: 'Setup TypeScript', status: 'in-progress', priority: 'urgent', assignee: 'John Doe', tags: ['setup','typescript'], createdAt: new Date() },
  'task-4': { id: 'task-4', title: 'Create project structure', description: 'Folders and files', status: 'done', priority: 'low', assignee: 'Jane Smith', tags: ['setup'], createdAt: new Date() },
  'task-5': { id: 'task-5', title: 'Install dependencies', status: 'done', priority: 'low', assignee: 'John Doe', tags: ['setup'], createdAt: new Date() },
};

const actions = {
  onTaskMove: (id: string, from: string, to: string, index: number) => console.log('move', { id, from, to, index }),
  onTaskCreate: (colId: string, task: KanbanTask) => console.log('create', { colId, task }),
  onTaskUpdate: (id: string, updates: Partial<KanbanTask>) => console.log('update', { id, updates }),
  onTaskDelete: (id: string) => console.log('delete', id),
};

export const Default: Story = {
  args: { columns: sampleColumns, tasks: sampleTasks, ...actions },
};

export const Empty: Story = {
  args: { columns: sampleColumns.map(c => ({ ...c, taskIds: [] })), tasks: {}, ...actions },
};

export const LargeDataset: Story = {
  args: {
    columns: sampleColumns,
    tasks: Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`task-${i}`, {
      id: `task-${i}`, title: `Task ${i}`, status: i % 4 === 0 ? 'todo' : i % 4 === 1 ? 'in-progress' : i % 4 === 2 ? 'review' : 'done', createdAt: new Date(),
    }] as const)),
    ...actions,
  },
};

export const MobileResponsive: Story = {
  args: { columns: sampleColumns, tasks: sampleTasks, ...actions },
  parameters: { viewport: { defaultViewport: 'iphone14' } },
};

export const InteractivePlayground: Story = {
  args: { columns: sampleColumns, tasks: sampleTasks, ...actions },
  parameters: { controls: { expanded: true } },
};
