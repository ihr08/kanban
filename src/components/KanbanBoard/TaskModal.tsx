// src/components/KanbanBoard/TaskModal.tsx
import { Modal } from '../primitives/Modal';
import { KanbanTask } from './KanbanBoard.types';
import { useState, useEffect } from 'react';

export const TaskModal = ({
  task,
  onClose,
  onSave,
  onDelete,
}: {
  task: KanbanTask | null;
  onClose: () => void;
  onSave: (id: string, updates: Partial<KanbanTask>) => void;
  onDelete: (id: string) => void;
}) => {
  const [draft, setDraft] = useState<Partial<KanbanTask>>({});
  useEffect(() => { if (task) setDraft(task); }, [task]);
  if (!task) return null;

  return (
    <Modal isOpen={!!task} onClose={onClose} title="Edit Task" className="task-modal">
      <div id="modal-description" className="sr-only">Update task details below</div>
      <div className="space-y-3">
        <input className="w-full border rounded p-2" value={draft.title ?? ''} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder="Title" />
        <textarea className="w-full border rounded p-2" value={draft.description ?? ''} onChange={e => setDraft({ ...draft, description: e.target.value })} placeholder="Description" />
        <select className="w-full border rounded p-2" value={draft.priority ?? 'medium'} onChange={e => setDraft({ ...draft, priority: e.target.value as KanbanTask['priority'] })}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
          <option value="urgent">urgent</option>
        </select>
        <input className="w-full border rounded p-2" value={draft.assignee ?? ''} onChange={e => setDraft({ ...draft, assignee: e.target.value })} placeholder="Assignee" />
        <input className="w-full border rounded p-2" type="date" onChange={e => setDraft({ ...draft, dueDate: e.target.value ? new Date(e.target.value) : undefined as Date | undefined })} />
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button className="px-3 py-1.5 rounded border" onClick={() => onDelete(task.id)}>Delete</button>
        <button className="px-3 py-1.5 rounded bg-primary-600 text-white" onClick={() => onSave(task.id, draft)}>Save</button>
      </div>
    </Modal>
  );
};
