'use client';

import { useState, useEffect } from 'react';
import { Copy, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/lib/theme-context';

interface PromptCardProps {
  promptText?: string;
  content?: string;
  onCopy?: () => void;
  onSave?: () => void;
  onGenerateCode?: () => void;
  isDarkMode?: boolean;
}

export function PromptCard({
  promptText,
  content,
  onCopy,
  onSave,
  onGenerateCode,
  isDarkMode
}: PromptCardProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const { theme } = useTheme();
  const text = promptText || content || '';

  useEffect(() => {
    if (isDarkMode !== undefined) {
      setDarkMode(isDarkMode);
    } else {
      setDarkMode(theme === 'dark');
    }
  }, [theme, isDarkMode]);

  useEffect(() => {
    let currentIndex = 0;
    setDisplayedText('');
    setIsTypingComplete(false);

    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsTypingComplete(true);
          clearInterval(interval);
        }
      }, 25);

      return () => clearInterval(interval);
    }, 300);

    return () => clearTimeout(startTimeout);
  }, [text]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (onCopy) onCopy();
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSave = () => {
    if (onSave) onSave();
  };

  const handleGenerateCode = () => {
    if (onGenerateCode) onGenerateCode();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-[800px] rounded-lg p-6 mx-auto"
      style={{
        backgroundColor: darkMode ? '#0F0F10' : '#FFFFFF',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-[20px] font-semibold"
          style={{
            background: darkMode
              ? 'linear-gradient(135deg, #3A7BD5 0%, #141E30 100%)'
              : '#1A1A1A',
            WebkitBackgroundClip: darkMode ? 'text' : 'unset',
            WebkitTextFillColor: darkMode ? 'transparent' : 'unset',
            backgroundClip: darkMode ? 'text' : 'unset',
            color: darkMode ? 'transparent' : '#1A1A1A',
          }}
        >
          Seu Prompt está Pronto!
        </motion.h2>

        <div className="flex items-center gap-3">
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="p-2 transition-colors duration-200"
            style={{
              color: copied
                ? (darkMode ? '#F7C948' : '#6A43FF')
                : (darkMode ? '#E6E6E6' : '#1A1A1A'),
              cursor: 'pointer',
            }}
            aria-label={copied ? 'Copiado!' : 'Copiar'}
            title={copied ? 'Copiado!' : 'Copiar'}
          >
            <Copy size={20} />
          </motion.button>

          <motion.button
            onClick={handleSave}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="p-2 transition-colors duration-200 hover:text-[var(--hover-color)]"
            style={{
              color: darkMode ? '#E6E6E6' : '#1A1A1A',
              cursor: 'pointer',
              ['--hover-color' as string]: darkMode ? '#F7C948' : '#6A43FF',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = darkMode ? '#F7C948' : '#6A43FF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = darkMode ? '#E6E6E6' : '#1A1A1A';
            }}
            aria-label="Salvar"
            title="Salvar"
          >
            <Save size={20} />
          </motion.button>

          <motion.button
            onClick={handleGenerateCode}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="px-5 py-2.5 rounded-md text-[15px] font-medium transition-colors duration-200"
            style={{
              backgroundColor: darkMode ? '#3A7BD5' : '#C6B5FF',
              color: darkMode ? '#FFFFFF' : '#2D2D2D',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = darkMode ? '#356EBF' : '#BBA6FF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = darkMode ? '#3A7BD5' : '#C6B5FF';
            }}
          >
            Gerar Código
          </motion.button>
        </div>
      </div>

      <div
        className="rounded-md p-4 overflow-y-auto scrollbar-custom"
        style={{
          backgroundColor: darkMode ? '#000000' : '#FFFFFF',
          maxHeight: '450px',
          marginTop: '16px',
        }}
      >
        <pre
          className="text-[14px] font-normal whitespace-pre-wrap break-words font-sans"
          style={{
            lineHeight: '1.6',
            color: darkMode ? '#E6E6E6' : '#1A1A1A',
          }}
        >
          {displayedText}
          {!isTypingComplete && (
            <span
              className="inline-block w-0.5 h-4 ml-1 animate-pulse"
              style={{
                backgroundColor: darkMode ? '#E6E6E6' : '#1A1A1A',
              }}
            />
          )}
        </pre>
      </div>

      <style jsx>{`
        .scrollbar-custom {
          scrollbar-width: thin;
          scrollbar-color: ${darkMode ? '#A1A1A1' : '#C8C8C8'} transparent;
        }

        .scrollbar-custom::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-custom::-webkit-scrollbar-track {
          background: transparent;
        }

        .scrollbar-custom::-webkit-scrollbar-thumb {
          background: ${darkMode ? '#A1A1A1' : '#C8C8C8'};
          border-radius: 3px;
        }

        .scrollbar-custom::-webkit-scrollbar-thumb:hover {
          background: ${darkMode ? '#C0C0C0' : '#A0A0A0'};
        }
      `}</style>
    </motion.div>
  );
}
