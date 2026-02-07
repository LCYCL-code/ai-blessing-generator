import React from 'react';
import { useAppStore } from '@/store';
import { Plug, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ApiConnectCardProps {
    onOpenSettings: () => void;
}

export const ApiConnectCard: React.FC<ApiConnectCardProps> = ({ onOpenSettings }) => {
    const { apiKey, useMock } = useAppStore();

    // 如果已配置 API key 且不是 mock 模式，不显示引导卡片
    const isConfigured = apiKey && !useMock;

    if (isConfigured) {
        return null;
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="w-full"
            >
                <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 rounded-xl p-4 sm:p-5">
                    <div className="flex items-start gap-3 sm:gap-4">
                        {/* 图标 */}
                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-full flex items-center justify-center">
                            <Plug className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>

                        {/* 内容 */}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-text-primary font-medium text-sm sm:text-base flex items-center gap-2">
                                连接你的 AI
                                <span className="text-[10px] sm:text-xs px-1.5 py-0.5 bg-accent/20 text-accent rounded-full">
                                    推荐
                                </span>
                            </h3>
                            <p className="text-text-secondary text-xs sm:text-sm mt-1">
                                {useMock
                                    ? '当前使用示例模式，接入 API 让祝福更真挚'
                                    : '配置你的 API 密钥，获得个性化祝福语'}
                            </p>

                            {/* 配置按钮 */}
                            <button
                                onClick={onOpenSettings}
                                className="mt-3 inline-flex items-center gap-1 text-primary hover:text-primary/80 text-xs sm:text-sm font-medium transition-colors group"
                            >
                                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                配置 API
                                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};
