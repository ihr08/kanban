export const reorderTasks = (tasks: string[], start: number, end: number): string[] => {
  const next = [...tasks];
  const [removed] = next.splice(start, 1);
  next.splice(end, 0, removed);
  return next;
};

export const moveTaskBetweenColumns = (
  source: string[],
  dest: string[],
  sourceIndex: number,
  destIndex: number
): { source: string[]; destination: string[] } => {
  const sourceClone = [...source];
  const destClone = [...dest];
  const [removed] = sourceClone.splice(sourceIndex, 1);
  destClone.splice(destIndex, 0, removed);
  return { source: sourceClone, destination: destClone };
};
