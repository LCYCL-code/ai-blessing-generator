import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TypewriterProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 50, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const lastPlayedTextRef = useRef<string>('');

  useEffect(() => {
    // 只有当 text 发生变化且与上次播放的不同时才重新播放
    if (text !== lastPlayedTextRef.current) {
      setDisplayedText('');
      setCurrentIndex(0);
      setIsComplete(false);
      lastPlayedTextRef.current = text;
    }
  }, [text]);

  useEffect(() => {
    if (isComplete) return;

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (currentIndex === text.length && text.length > 0) {
      setIsComplete(true);
      onComplete?.();
    }
  }, [currentIndex, text, speed, onComplete, isComplete]);

  // 如果已完成播放，直接显示完整文本（避免编辑后闪烁）
  const showText = isComplete ? text : displayedText;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-lg md:text-xl leading-relaxed text-gray-100 font-light"
    >
      {showText}
      {!isComplete && currentIndex < text.length && (
        <span className="inline-block w-0.5 h-5 ml-1 bg-primary animate-pulse align-middle" />
      )}
    </motion.div>
  );
};
