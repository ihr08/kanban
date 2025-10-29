// src/components/KanbanBoard/KanbanColumn.tsx
import { Button } from '../primitives/Button';
import { KanbanTask, KanbanColumn as TCol } from './KanbanBoard.types';
import { KanbanCard } from './KanbanCard';

interface KanbanColumnProps {
  column: TCol;
  tasks: KanbanTask[];
  onAddTask: (columnId: string) => void;
  onEditTask: (task: KanbanTask) => void;
  onDeleteTask: (taskId: string) => void;
  onDragOverCard: (taskId: string, index: number) => void;
  isDropAllowed: boolean;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column, tasks, onAddTask, onEditTask, onDeleteTask, onDragOverCard, isDropAllowed,
}) => {
  return (
    <section
      role="region"
      aria-label={`${column.title} column. ${tasks.length} tasks.`}
      className={`kanban-column w-[300px] shrink-0 bg-neutral-50 rounded-xl border border-neutral-200 flex flex-col`}
    >
      <header className="sticky top-0 z-10 bg-neutral-50 p-3 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-neutral-900">{column.title}</h3>
          <span className="text-xs text-neutral-500">{tasks.length}{typeof column.maxTasks === 'number' ? ` / ${column.maxTasks}` : ''}</span>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto p-3 space-y-3" aria-disabled={!isDropAllowed}>
        {tasks.length === 0 && <p className="text-sm text-neutral-500">No tasks</p>}
        {tasks.map((t, idx) => (
          <KanbanCard
            key={t.id}
            task={t}
            index={idx}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            draggableProps={{
              draggable: true,
              onDragStart: () => onDragOverCard(t.id, idx),
              onKeyDown: (e) => {
                if (e.key === 'Enter' || e.key === ' ') onDragOverCard(t.id, idx);
              },
            }}
          />
        ))}
      </div>
      <footer className="p-3 border-t">
        <Button onClick={() => onAddTask(column.id)}>Add Task</Button>
      </footer>
    </section>
  );
};
