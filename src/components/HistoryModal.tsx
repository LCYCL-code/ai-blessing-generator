import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Trash2, Clock } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { NeonButton } from './NeonButton';
import { useAppStore, HistoryItem } from '@/store';
import { toast } from './Toast';

interface HistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose }) => {
    const { history, removeHistory, clearHistory } = useAppStore();

    const handleCopy = async (content: string) => {
        await navigator.clipboard.writeText(content);
        toast.success('已复制到剪贴板');
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString('zh-CN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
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
                        className="relative w-full max-w-lg z-10 max-h-[80vh] flex flex-col"
                    >
                        <GlassCard className="border-primary/30 bg-gradient-to-b from-slate-900/90 to-slate-800/90 shadow-2xl backdrop-blur-xl flex flex-col h-full">
                            {/* Header */}
                            <div className="flex items-center justify-between pb-4 border-b border-white/10">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-primary" />
                                    <h3 className="text-xl font-bold text-white">历史记录</h3>
                                    <span className="text-xs text-gray-500">({history.length})</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    {history.length > 0 && (
                                        <button
                                            onClick={() => {
                                                if (confirm('确定清空所有历史记录吗？')) {
                                                    clearHistory();
                                                    toast.success('已清空历史记录');
                                                }
                                            }}
                                            className="text-xs text-gray-400 hover:text-red-400 transition-colors"
                                        >
                                            清空
                                        </button>
                                    )}
                                    <button
                                        onClick={onClose}
                                        className="p-1 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto py-4 space-y-3 min-h-[200px] max-h-[50vh]">
                                {history.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                        <Clock className="w-12 h-12 mb-2 opacity-30" />
                                        <p className="text-sm">暂无历史记录</p>
                                        <p className="text-xs mt-1">生成的祝福语会自动保存在这里</p>
                                    </div>
                                ) : (
                                    history.map((item) => (
                                        <HistoryItemCard
                                            key={item.id}
                                            item={item}
                                            onCopy={() => handleCopy(item.content)}
                                            onDelete={() => removeHistory(item.id)}
                                            formatDate={formatDate}
                                        />
                                    ))
                                )}
                            </div>

                            {/* Footer */}
                            <div className="pt-4 border-t border-white/10">
                                <NeonButton className="w-full" onClick={onClose}>
                                    关闭
                                </NeonButton>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

// 单条历史记录卡片
const HistoryItemCard: React.FC<{
    item: HistoryItem;
    onCopy: () => void;
    onDelete: () => void;
    formatDate: (t: number) => string;
}> = ({ item, onCopy, onDelete, formatDate }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-primary/20 transition-all group"
        >
            <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <span>{formatDate(item.createdAt)}</span>
                        <span className="text-primary/60">{item.holiday || '默认'}</span>
                        <span>→</span>
                        <span>{item.target}</span>
                    </div>
                    <p className="text-sm text-gray-200 line-clamp-2">{item.content}</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={onCopy}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-white/5 rounded transition-all"
                        title="复制"
                    >
                        <Copy className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onDelete}
                        className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded transition-all"
                        title="删除"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};
