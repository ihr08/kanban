// src/components/KanbanBoard/KanbanBoard.tsx
import { useMemo, useState, useCallback } from 'react';
import { KanbanViewProps, KanbanTask } from './KanbanBoard.types';
import { KanbanColumn } from './KanbanColumn';
import { TaskModal } from './TaskModal';
import { useDragAndDrop } from '../../hooks/useDragAndDrop';
import { useKanbanBoard } from '../../hooks/useKanbanBoard';

export const KanbanBoard: React.FC<KanbanViewProps> = ({
  columns, tasks, onTaskMove, onTaskCreate, onTaskUpdate, onTaskDelete,
}) => {
  const [editing, setEditing] = useState<KanbanTask | null>(null);
  const { draggedId, dragOverIndex, handleDragStart, handleDragOver, handleDragEnd } = useDragAndDrop();
  const { canDropInto } = useKanbanBoard(columns, tasks);

  const tasksByColumn = useMemo(() => {
    const map: Record<string, KanbanTask[]> = {};
    for (const col of columns) map[col.id] = col.taskIds.map(id => tasks[id]).filter(Boolean);
    return map;
  }, [columns, tasks]);

  const handleAddTask = useCallback((columnId: string) => {
    const newTask: KanbanTask = {
      id: `task-${Date.now()}`,
      title: 'New Task',
      status: columnId,
      priority: 'medium',
      createdAt: new Date(),
    };
    onTaskCreate(columnId, newTask);
  }, [onTaskCreate]);

  return (
    <div className="overflow-x-auto snap-x snap-mandatory">
      <div className="flex gap-4 p-4">
        {columns.map(col => (
          <div
            key={col.id}
            className={`snap-start`}
            onDragOver={(e) => { e.preventDefault(); }}
            onDrop={() => {
              if (!draggedId) return;
              const fromColId = Object.keys(tasksByColumn).find(cid => tasksByColumn[cid].some(t => t.id === draggedId))!;
              const toColId = col.id;
              if (!canDropInto(toColId)) return handleDragEnd();
              const toList = tasksByColumn[toColId];
              const toIdx = typeof dragOverIndex === 'number' ? dragOverIndex : toList.length;
              onTaskMove(draggedId, fromColId, toColId, toIdx);
              handleDragEnd();
            }}
          >
            <KanbanColumn
              column={col}
              tasks={tasksByColumn[col.id]}
              onAddTask={handleAddTask}
              onEditTask={setEditing}
              onDeleteTask={onTaskDelete}
              onDragOverCard={(taskId, index) => { handleDragStart(taskId); handleDragOver(col.id, index); }}
              isDropAllowed={canDropInto(col.id)}
            />
          </div>
        ))}
      </div>

      <TaskModal
        task={editing}
        onClose={() => setEditing(null)}
        onSave={(id, updates) => { onTaskUpdate(id, updates); setEditing(null); }}
        onDelete={(id) => { onTaskDelete(id); setEditing(null); }}
      />
    </div>
  );
};
