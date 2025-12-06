'use client';

import { useState } from 'react';
import { PromptInput } from '@/components/PromptInput';
import { PromptCard } from '@/components/PromptCard';

export default function DashboardPage() {
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');

  const handlePromptGenerated = (prompt: string) => {
    setGeneratedPrompt(prompt);
  };

  const handleGenerateCode = () => {
    console.log('Generating code...');
  };

  const handleSavePrompt = () => {
    console.log('Saving prompt...');
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--synthify-bg)] px-20 py-16 flex flex-col items-center justify-center gap-8">
      <h1 className="text-5xl font-bold leading-tight text-center text-gradient-blue mb-12 max-w-[800px]">
        Transforme sua ideia em realidade com a IA.
      </h1>

      <PromptInput onPromptGenerated={handlePromptGenerated} />

      {generatedPrompt && (
        <PromptCard
          content={generatedPrompt}
          onGenerateCode={handleGenerateCode}
          onSave={handleSavePrompt}
        />
      )}
    </div>
  );
}
