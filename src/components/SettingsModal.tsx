import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store';
import { X, ShieldCheck, Zap } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { apiKey, apiUrl, model, useMock, setApiKey, setApiUrl, setModel, setUseMock } = useAppStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-md"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-cream-200 max-h-[90vh] overflow-y-auto">
              {/* 头部 */}
              <div className="flex items-center justify-between p-5 border-b border-cream-200">
                <h2 className="text-lg font-semibold text-text-primary">API 配置</h2>
                <button
                  onClick={onClose}
                  className="p-1.5 text-text-muted hover:text-text-primary hover:bg-cream-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-5">
                {/* 体验模式开关 */}
                <div className="flex items-center justify-between p-4 bg-cream-50 rounded-xl border border-cream-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-text-primary text-sm">先试试效果</p>
                      <p className="text-xs text-text-muted">使用示例数据体验功能</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useMock}
                      onChange={(e) => setUseMock(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-cream-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-cream-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                {!useMock && (
                  <>
                    {/* 安全提示 */}
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex gap-3">
                      <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-green-700 leading-relaxed">
                        <p className="font-medium mb-1">🔒 你的 Key 很安全</p>
                        <p>密钥仅保存在本地浏览器中，不会上传到任何服务器。</p>
                      </div>
                    </div>

                    {/* API 获取快捷链接 */}
                    <div className="bg-cream-50 border border-cream-200 rounded-xl p-4">
                      <p className="text-xs font-medium text-text-secondary mb-2">📍 没有 API？点击下方链接快速获取：</p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href="https://docs.bigmodel.cn/cn/api/introduction"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs px-3 py-1.5 bg-white border border-cream-300 rounded-full text-primary hover:bg-primary hover:text-white transition-colors"
                        >
                          智谱 AI
                        </a>
                        <a
                          href="https://platform.openai.com/api-keys"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs px-3 py-1.5 bg-white border border-cream-300 rounded-full text-primary hover:bg-primary hover:text-white transition-colors"
                        >
                          OpenAI
                        </a>
                        <a
                          href="https://cloud.siliconflow.cn/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs px-3 py-1.5 bg-white border border-cream-300 rounded-full text-primary hover:bg-primary hover:text-white transition-colors"
                        >
                          硅基流动
                        </a>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">API 地址</label>
                        <input
                          type="text"
                          value={apiUrl}
                          onChange={(e) => setApiUrl(e.target.value)}
                          placeholder="https://api.openai.com/v1"
                          className="w-full bg-cream-50 border border-cream-300 rounded-lg px-4 py-2.5 text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">API 密钥</label>
                        <input
                          type="password"
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          placeholder="sk-..."
                          className="w-full bg-cream-50 border border-cream-300 rounded-lg px-4 py-2.5 text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">模型名称</label>
                        <input
                          type="text"
                          value={model}
                          onChange={(e) => setModel(e.target.value)}
                          placeholder="gpt-3.5-turbo"
                          className="w-full bg-cream-50 border border-cream-300 rounded-lg px-4 py-2.5 text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>
                  </>
                )}

                <button
                  onClick={onClose}
                  className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl transition-colors"
                >
                  {useMock ? '开始体验' : '保存配置'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
