// src/hooks/useKanbanBoard.ts
import { useCallback } from 'react';
import { KanbanColumn, KanbanTask } from '../components/KanbanBoard/KanbanBoard.types';
import { moveTaskBetweenColumns, reorderTasks } from '../utils/column.utils';

export const useKanbanBoard = (
  columns: KanbanColumn[],
  tasks: Record<string, KanbanTask>
) => {
  const findColumnByTask = useCallback(
    (taskId: string) => columns.find(c => c.taskIds.includes(taskId))?.id ?? null,
    [columns]
  );

  const moveWithinColumn = useCallback(
    (colId: string, from: number, to: number) => {
      const col = columns.find(c => c.id === colId);
      if (!col) return null;
      return reorderTasks(col.taskIds, from, to);
    },
    [columns]
  );

  const moveAcrossColumns = useCallback(
    (fromColId: string, toColId: string, fromIdx: number, toIdx: number) => {
      const fromCol = columns.find(c => c.id === fromColId);
      const toCol = columns.find(c => c.id === toColId);
      if (!fromCol || !toCol) return null;
      return moveTaskBetweenColumns(fromCol.taskIds, toCol.taskIds, fromIdx, toIdx);
    },
    [columns]
  );

  const canDropInto = useCallback(
    (toColId: string) => {
      const toCol = columns.find(c => c.id === toColId);
      if (!toCol) return false;
      if (typeof toCol.maxTasks === 'number' && toCol.taskIds.length >= toCol.maxTasks) return false;
      return true;
    },
    [columns]
  );

  return { findColumnByTask, moveWithinColumn, moveAcrossColumns, canDropInto, columns, tasks };
};
