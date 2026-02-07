import React, { useState } from 'react';
import { GlassCard } from '@/components/GlassCard';
import { NeonButton } from '@/components/NeonButton';
import { SelectWithCustom, HOLIDAY_OPTIONS, TARGET_OPTIONS, STYLE_OPTIONS } from '@/components/SelectWithCustom';
import { ApiConnectCard } from '@/components/ApiConnectCard';
import { SettingsModal } from '@/components/SettingsModal';
import { ResultModal } from '@/components/ResultModal';
import { HistoryModal } from '@/components/HistoryModal';
import { useBlessingForm } from '@/hooks/useBlessingForm';
import { Sparkles, History, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const {
    target,
    setTarget,
    theme,
    setTheme,
    style,
    setStyle,
    holiday,
    setHoliday,
    loading,
    result,
    setResult,
    showResult,
    handleGenerate,
    closeResult,
  } = useBlessingForm();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-16 sm:py-12 relative overflow-hidden bg-cream-100">
      {/* 柔和背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-56 sm:w-80 h-56 sm:h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* 顶部工具栏 - 移动端优化 */}
      <header className="absolute top-0 left-0 right-0 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between z-50">
        <div className="text-text-secondary text-xs sm:text-sm font-medium tracking-wide">
          祝福语生成器
        </div>
        <div className="flex items-center gap-0.5 sm:gap-1">
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="p-2 sm:p-2.5 text-text-muted hover:text-text-primary hover:bg-cream-200 rounded-full transition-all duration-200"
            title="历史记录"
          >
            <History className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 sm:p-2.5 text-text-muted hover:text-text-primary hover:bg-cream-200 rounded-full transition-all duration-200"
            title="API 设置"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      <HistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />

      <ResultModal
        isOpen={showResult}
        onClose={closeResult}
        result={result}
        onResultChange={setResult}
        onRegenerate={handleGenerate}
        isLoading={loading}
      />

      {/* 主内容区 - 移动端适配 */}
      <div className="max-w-2xl w-full z-10 space-y-6 sm:space-y-8">
        {/* 标题区 - 移动端字号调整 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-2"
        >
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-text-primary tracking-tight">
            新年祝福
          </h1>
          <p className="mt-3 sm:mt-4 text-text-secondary text-base sm:text-lg">
            让 AI 帮你写出真挚的祝福语
          </p>
        </motion.div>

        {/* 输入卡片 - 移动端优化 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GlassCard className="space-y-5 sm:space-y-6 bg-white/80 border-cream-300 shadow-sm backdrop-blur-sm">
            {/* 移动端单列，桌面端双列 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectWithCustom
                label="场景/节日"
                value={holiday}
                onChange={setHoliday}
                options={HOLIDAY_OPTIONS}
                placeholder="请选择节日/场景..."
                customPlaceholder="例如：乔迁之喜、开业大吉..."
                customLabel="✨ 自定义节日..."
              />

              <SelectWithCustom
                label="祝福对象"
                value={target}
                onChange={setTarget}
                options={TARGET_OPTIONS}
                placeholder="请选择祝福对象..."
                customPlaceholder="例如：我的猫咪、室友..."
                customLabel="✨ 自定义对象..."
              />
            </div>

            <SelectWithCustom
              label="语言风格（可选）"
              value={style}
              onChange={setStyle}
              options={STYLE_OPTIONS}
              placeholder="请选择风格（默认智能匹配）..."
              customPlaceholder="例如：Rap 风格、莎士比亚风格..."
              customLabel="✨ 自定义风格..."
            />

            <div className="flex flex-col gap-2 w-full">
              <label className="text-sm text-text-secondary">补充说明（可选）</label>
              <input
                type="text"
                placeholder="例如：感谢帮忙带饭、祝早日升职加薪..."
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && target && !loading) {
                    e.preventDefault();
                    handleGenerate();
                  }
                }}
                className="w-full bg-cream-50 border border-cream-300 rounded-lg px-4 py-3 text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-text-muted text-sm sm:text-base"
              />
            </div>

            <NeonButton
              className="w-full h-11 sm:h-12 text-sm sm:text-base font-medium"
              onClick={handleGenerate}
              isLoading={loading}
              disabled={!target}
            >
              {loading ? '正在生成...' : (
                <>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  生成祝福语
                </>
              )}
            </NeonButton>
          </GlassCard>
        </motion.div>

        {/* API 连接引导卡片 */}
        <ApiConnectCard onOpenSettings={() => setIsSettingsOpen(true)} />
      </div>

      {/* 简洁页脚 - 移动端隐藏或简化 */}
      <footer className="absolute bottom-3 sm:bottom-4 w-full text-center px-4">
        <p className="text-text-muted text-[10px] sm:text-xs">
          按 Enter 快速生成 · 点击右上角查看历史
        </p>
      </footer>
    </div>
  );
};
