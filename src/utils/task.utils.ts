// src/utils/task.utils.ts
export const isOverdue = (dueDate: Date): boolean => new Date() > dueDate;
export const getInitials = (name: string): string =>
  name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);
export const getPriorityColor = (priority?: string): string => {
  const colors = {
    low: 'border-l-4 border-blue-500',
    medium: 'border-l-4 border-yellow-500',
    high: 'border-l-4 border-orange-500',
    urgent: 'border-l-4 border-red-500',
  } as const;
  return colors[(priority as keyof typeof colors) ?? 'medium'];
};
export const formatDate = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;


