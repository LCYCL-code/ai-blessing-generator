import { useState } from 'react';
import { generateBlessing } from '@/api';
import { useAppStore } from '@/store';
import { toast } from '@/components/Toast';

export interface BlessingFormState {
    target: string;
    theme: string;
    style: string;
    holiday: string;
    loading: boolean;
    result: string;
    showResult: boolean;
}

export const useBlessingForm = () => {
    const [target, setTarget] = useState('');
    const [theme, setTheme] = useState('');
    const [style, setStyle] = useState('');
    const [holiday, setHoliday] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState('');
    const [showResult, setShowResult] = useState(false);
    const { addHistory } = useAppStore();

    const handleGenerate = async () => {
        if (!target) return;

        setLoading(true);

        try {
            const response = await generateBlessing({ target, theme, style, holiday });
            setResult(response.content);
            setShowResult(true);
            // 保存到历史记录
            addHistory({
                content: response.content,
                target,
                holiday,
                style,
                theme,
            });
        } catch (error) {
            console.error('Failed to generate blessing:', error);
            toast.error('生成失败，请检查网络或 API 设置');
        } finally {
            setLoading(false);
        }
    };

    const closeResult = () => setShowResult(false);

    return {
        // 表单状态
        target,
        setTarget,
        theme,
        setTheme,
        style,
        setStyle,
        holiday,
        setHoliday,
        // 生成状态
        loading,
        result,
        setResult,
        showResult,
        // 操作方法
        handleGenerate,
        closeResult,
    };
};
