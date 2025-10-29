// src/components/KanbanBoard/KanbanCard.tsx
import { KanbanTask } from './KanbanBoard.types';
import { formatDate, getPriorityColor, isOverdue } from '../../utils/task.utils';
import { Avatar } from '../primitives/Avatar';

interface KanbanCardProps {
  task: KanbanTask;
  index: number;
  onEdit: (task: KanbanTask) => void;
  onDelete: (taskId: string) => void;
  draggableProps?: React.HTMLAttributes<HTMLDivElement>;
  isDragging?: boolean;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ task, onEdit, draggableProps, isDragging }) => {
  const priorityBorder = getPriorityColor(task.priority);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${task.title}. Status: ${task.status}. Priority: ${task.priority ?? 'medium'}. Press space to grab.`}
      aria-grabbed={!!isDragging}
      className={`kanban-card bg-white border border-neutral-200 rounded-lg p-3 shadow-card hover:shadow-card-hover transition-shadow cursor-grab active:cursor-grabbing ${priorityBorder}`}
      onDoubleClick={() => onEdit(task)}
      {...draggableProps}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-medium text-sm text-neutral-900 line-clamp-2">{task.title}</h4>
        {task.priority && <span className="text-xs px-2 py-0.5 rounded bg-neutral-100">{task.priority}</span>}
      </div>
      {task.description && <p className="text-xs text-neutral-600 mb-2 line-clamp-2">{task.description}</p>}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {task.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs bg-neutral-100 px-2 py-0.5 rounded">{tag}</span>
          ))}
        </div>
        {task.assignee && <Avatar name={task.assignee} />}
      </div>
      {task.dueDate && (
        <div className={`text-xs mt-2 ${isOverdue(task.dueDate) ? 'text-red-600' : 'text-neutral-500'}`}>
          Due: {formatDate(task.dueDate)}
        </div>
      )}
    </div>
  );
};
