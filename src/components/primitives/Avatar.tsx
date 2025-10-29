// src/components/primitives/Avatar.tsx
export const Avatar = ({ name }: { name: string }) => (
  <div className="w-6 h-6 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center">
    {name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)}
  </div>
);

// src/components/primitives/Button.tsx
export const Button = ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className="px-3 py-1.5 rounded-md bg-primary-600 text-white hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-primary-600" {...props}>
    {children}
  </button>
);

// src/components/primitives/Modal.tsx
export const Modal = ({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-modal w-full max-w-lg">
        <header className="p-4 border-b">
          <h2 id="modal-title" className="text-lg font-medium">{title}</h2>
        </header>
        <div className="p-4">{children}</div>
        <footer className="p-4 border-t flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </footer>
      </div>
    </div>
  );
};
