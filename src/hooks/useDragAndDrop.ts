// src/hooks/useDragAndDrop.ts
import { useState, useCallback } from 'react';

interface DragState {
  isDragging: boolean;
  draggedId: string | null;
  dropTargetId: string | null;
  dragOverIndex: number | null;
}

export const useDragAndDrop = () => {
  const [state, setState] = useState<DragState>({
    isDragging: false,
    draggedId: null,
    dropTargetId: null,
    dragOverIndex: null,
  });

  const handleDragStart = useCallback((id: string) => {
    setState(s => ({ ...s, isDragging: true, draggedId: id }));
  }, []);

  const handleDragOver = useCallback((targetId: string, index: number) => {
    setState(s => ({ ...s, dropTargetId: targetId, dragOverIndex: index }));
  }, []);

  const handleDragEnd = useCallback(() => {
    setState({ isDragging: false, draggedId: null, dropTargetId: null, dragOverIndex: null });
  }, []);

  return { ...state, handleDragStart, handleDragOver, handleDragEnd };
};
