import { useCallback, useState } from 'react';
import { CustomToastError } from '../error/indexerrors.js';
import { ToastContext } from './toastContext.js';

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, isError = false) => {
    setToast({ id: Date.now(), message, isError });
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <CustomToastError
          key={toast.id}
          message={toast.message}
          isError={toast.isError}
          onClose={() => setToast(null)}
        />
      )}
    </ToastContext.Provider>
  );
}
