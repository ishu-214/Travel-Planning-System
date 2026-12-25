import { CheckCircle2, Info } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function ToastContainer() {
  const { toasts } = useTravel();
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? (
            <CheckCircle2 size={18} />
          ) : (
            <Info size={18} />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
