import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface SelectOption {
    value: string;
    label: string;
}

interface SelectWithCustomProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    options: (string | SelectOption)[];
    placeholder?: string;
    customPlaceholder?: string;
    customLabel?: string;
    className?: string;
}

export const SelectWithCustom: React.FC<SelectWithCustomProps> = ({
    label,
    value,
    onChange,
    options,
    placeholder = '请选择...',
    customPlaceholder = '请输入自定义内容...',
    customLabel = '✨ 自定义...',
    className,
}) => {
    const [isCustom, setIsCustom] = useState(false);
    const [customValue, setCustomValue] = useState('');

    // 规范化选项为统一格式
    const normalizedOptions = options.map((opt) =>
        typeof opt === 'string' ? { value: opt, label: opt } : opt
    );

    const optionValues = normalizedOptions.map((o) => o.value);

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        if (val === '__custom__') {
            setIsCustom(true);
            onChange('');
        } else {
            setIsCustom(false);
            onChange(val);
        }
    };

    const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomValue(e.target.value);
        onChange(e.target.value);
    };

    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="text-sm text-text-secondary">{label}</label>}
            <div className="space-y-3">
                <div className="relative">
                    <select
                        className={cn(
                            'w-full appearance-none bg-cream-50 border border-cream-300 rounded-lg px-4 py-3 text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer',
                            className
                        )}
                        onChange={handleSelectChange}
                        value={isCustom ? '__custom__' : optionValues.includes(value) ? value : ''}
                    >
                        <option value="" disabled className="bg-white text-text-muted">
                            {placeholder}
                        </option>
                        {normalizedOptions.map((opt) => (
                            <option key={opt.value} value={opt.value} className="bg-white text-text-primary">
                                {opt.label}
                            </option>
                        ))}
                        <option value="__custom__" className="bg-white text-primary font-medium">
                            {customLabel}
                        </option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
                </div>

                <AnimatePresence>
                    {isCustom && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <input
                                type="text"
                                placeholder={customPlaceholder}
                                value={customValue}
                                onChange={handleCustomChange}
                                className="w-full bg-cream-50 border border-primary/40 rounded-lg px-4 py-3 text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-text-muted"
                                autoFocus
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// 预设配置，方便直接使用
export const HOLIDAY_OPTIONS = [
    '🧧 2026 新年/春节',
    '🎄 圣诞节',
    '🎂 生日',
    '💝 情人节',
    '🥮 中秋节',
    '🎓 毕业季',
    '💑 婚礼祝福',
    '👶 满月/百天',
    '💼 入职/升职',
];

export const TARGET_OPTIONS = ['父母', '导师', '伴侣', '朋友', '领导', '同事'];

export const STYLE_OPTIONS = [
    '传统古风',
    '活泼可爱',
    '正式严谨',
    '幽默搞怪',
    '文艺清新',
    '赛博朋克',
    '极简主义',
];
