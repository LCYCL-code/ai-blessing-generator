import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, RefreshCw, Edit2, Check } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { NeonButton } from './NeonButton';
import { Typewriter } from './Typewriter';
import { toast } from './Toast';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: string;
  onResultChange: (val: string) => void;
  onRegenerate: () => void;
  isLoading?: boolean;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  isOpen,
  onClose,
  result,
  onResultChange,
  onRegenerate,
  isLoading = false
}) => {
  const [isEditing, setIsEditing] = useState(false);

  // 当弹窗打开时，重置编辑状态
  useEffect(() => {
    if (isOpen) {
      setIsEditing(false);
    }
  }, [isOpen]);

  const handleCopy = async () => {
    if (result) {
      await navigator.clipboard.writeText(result);
      toast.success('已复制到剪贴板');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg z-10"
          >
            <GlassCard className="border-primary/30 bg-gradient-to-b from-slate-900/90 to-slate-800/90 shadow-2xl backdrop-blur-xl">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6 pt-2">
                <div className="text-center space-y-1">
                  <h3 className="text-xl font-bold text-white tracking-wide">✨ 您的专属祝福 ✨</h3>
                  <div className="h-1 w-20 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto rounded-full opacity-50" />
                </div>

                <div className="min-h-[120px] relative px-4 py-2">
                  {/* Decorative Quotes */}
                  <div className="absolute top-0 left-0 text-5xl text-primary/10 font-serif leading-none">“</div>

                  {isEditing ? (
                    <textarea
                      value={result}
                      onChange={(e) => onResultChange(e.target.value)}
                      className="w-full h-full min-h-[140px] bg-white/5 rounded-lg text-lg leading-relaxed text-gray-100 font-light outline-none resize-none border border-white/10 focus:border-primary/30 p-3 transition-all"
                      autoFocus
                    />
                  ) : (
                    <div className="px-2 py-1 min-h-[140px] flex items-center justify-center">
                      <div className="text-lg leading-relaxed text-gray-100 font-light text-center w-full">
                        <Typewriter text={result} />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-0 right-0 text-5xl text-primary/10 font-serif leading-none rotate-180">“</div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <NeonButton
                    variant="secondary"
                    className="flex-1 text-sm py-2.5"
                    onClick={handleCopy}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    复制
                  </NeonButton>

                  <NeonButton
                    variant="secondary"
                    className="flex-1 text-sm py-2.5"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        完成
                      </>
                    ) : (
                      <>
                        <Edit2 className="w-4 h-4 mr-2" />
                        编辑
                      </>
                    )}
                  </NeonButton>

                  <NeonButton
                    variant="secondary"
                    className="flex-1 text-sm py-2.5"
                    onClick={onRegenerate}
                    disabled={isLoading}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                    {isLoading ? '生成中...' : '重写'}
                  </NeonButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
