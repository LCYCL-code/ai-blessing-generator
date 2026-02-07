import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, X } from 'lucide-react';
import { create } from 'zustand';

// Toast 状态管理
interface ToastState {
  message: string;
  type: 'success' | 'error' | null;
  show: () => void;
  hide: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  message: '',
  type: null,
  show: () => {},
  hide: () => set({ message: '', type: null }),
}));

// 便捷方法
export const toast = {
  success: (message: string) => {
    useToastStore.setState({ message, type: 'success' });
  },
  error: (message: string) => {
    useToastStore.setState({ message, type: 'error' });
  },
};

// Toast 组件
export const Toast: React.FC = () => {
  const { message, type, hide } = useToastStore();

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        hide();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, hide]);

  const isVisible = !!message && !!type;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] pointer-events-auto"
        >
          <div
            className={`
              flex items-center gap-3 px-5 py-3 rounded-xl
              backdrop-blur-xl border shadow-2xl
              ${type === 'success' 
                ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' 
                : 'bg-red-500/20 border-red-500/30 text-red-300'
              }
            `}
          >
            {type === 'success' ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 flex-shrink-0" />
            )}
            <span className="text-sm font-medium">{message}</span>
            <button
              onClick={hide}
              className="ml-2 p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
