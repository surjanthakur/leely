import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';

export default function CustomToastError({ message, isError = false, duration = 1000, onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  const theme = isError
    ? {
        title: 'Error',
        border: 'border-red-500 dark:border-red-400',
        text: 'text-red-700 dark:text-red-400',
        bar: 'bg-red-500 dark:bg-red-400',
      }
    : {
        title: 'Success',
        border: 'border-green-600 dark:border-green-400',
        text: 'text-green-700 dark:text-green-400',
        bar: 'bg-green-600 dark:bg-green-400',
      };

  return createPortal(
    <AnimatePresence onExitComplete={onClose}>
      {visible && (
        <motion.div
          role={isError ? 'alert' : 'status'}
          initial={{ opacity: 0, x: 40, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 40, scale: 0.9 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className={`fixed top-4 right-4 left-4 z-50 overflow-hidden rounded-2xl border-2 bg-white shadow-lg sm:left-auto sm:w-80 dark:bg-gray-900 ${theme.border}`}
        >
          <div className="px-4 py-3">
            <p className={`text-sm font-semibold ${theme.text}`}>{theme.title}</p>
            <p className="mt-0.5 text-sm wrap-break-word text-gray-700 dark:text-gray-300">
              {message}
            </p>
          </div>

          {/* countdown line */}
          <motion.div
            className={`h-1 origin-left ${theme.bar}`}
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: duration / 1000, ease: 'linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
