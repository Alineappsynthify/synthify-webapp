'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';

interface PromptInputProps {
  onPromptGenerated?: (prompt: string) => void;
}

export function PromptInput({ onPromptGenerated }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && onPromptGenerated) {
      const mockGeneratedPrompt = `# Prompt Gerado

Baseado na sua ideia: "${prompt}"

## Descrição do Projeto
Este é um aplicativo SaaS web completo que implementa a seguinte funcionalidade:

${prompt}

## Características Principais
- Interface moderna e responsiva
- Autenticação de usuários
- Dashboard interativo
- API RESTful
- Banco de dados otimizado

## Stack Tecnológica Recomendada
- Frontend: React/Next.js com TypeScript
- Backend: Node.js com Express
- Banco de Dados: PostgreSQL
- Autenticação: JWT
- Hospedagem: Vercel/AWS

## Próximos Passos
1. Configurar ambiente de desenvolvimento
2. Criar estrutura base do projeto
3. Implementar autenticação
4. Desenvolver componentes principais
5. Integrar com banco de dados
6. Realizar testes e deploy

Este prompt foi otimizado para uso com ferramentas de IA como ChatGPT, Claude ou outras plataformas de desenvolvimento assistido por IA.`;

      onPromptGenerated(mockGeneratedPrompt);
    }
  };

  return (
    <div className="w-full max-w-[920px]">
      <form onSubmit={handleSubmit}>
        <div className="w-full h-16 bg-[var(--synthify-sidebar)] border border-[var(--synthify-border)] rounded-2xl p-2 pl-5 flex items-center gap-3">
          <Search size={20} className="text-[var(--synthify-text-secondary)] flex-shrink-0" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Descreva aqui de forma resumida a sua ideia"
            className="flex-1 bg-transparent text-base font-normal text-[var(--synthify-text-primary)] placeholder:text-[var(--synthify-text-secondary)] outline-none"
          />
          <button
            type="submit"
            className="w-40 h-12 bg-[var(--synthify-btn-primary)] hover:bg-[var(--synthify-btn-primary-hover)] text-[var(--synthify-btn-primary-text)] rounded-xl text-[15px] font-semibold transition-all duration-200 hover:brightness-110 hover:scale-[1.02] cursor-pointer flex-shrink-0"
          >
            Criar Prompt
          </button>
        </div>
      </form>

      <p className="text-center text-sm font-normal text-[var(--synthify-text-secondary)] mt-4">
        Dica: Sempre comece a sua ideia com o seguinte texto &quot;Aplicativo Saas Web&quot;
      </p>
    </div>
  );
}
