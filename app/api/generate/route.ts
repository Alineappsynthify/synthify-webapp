import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Missing required field: prompt' },
        { status: 400 }
      );
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockResults = [
      `Baseado no prompt "${prompt}", aqui está um código otimizado e bem estruturado:\n\n// Implementação sugerida\nfunction processarDados(input) {\n  const resultado = input.map(item => ({\n    ...item,\n    processado: true,\n    timestamp: Date.now()\n  }));\n  return resultado;\n}\n\nEste código oferece uma solução eficiente e escalável para o problema apresentado.`,

      `Analisando seu prompt: "${prompt}"\n\nSugestão de implementação:\n\nclass GerenciadorDeEstado {\n  constructor() {\n    this.estado = new Map();\n  }\n\n  atualizar(chave, valor) {\n    this.estado.set(chave, valor);\n    this.notificarObservadores();\n  }\n\n  obter(chave) {\n    return this.estado.get(chave);\n  }\n}\n\nEsta abordagem oferece um gerenciamento de estado robusto e performático.`,

      `Resultado gerado para: "${prompt}"\n\nImplementação recomendada:\n\nasync function buscarDados(endpoint) {\n  try {\n    const response = await fetch(endpoint);\n    \n    if (!response.ok) {\n      throw new Error('Erro na requisição');\n    }\n    \n    const data = await response.json();\n    return { sucesso: true, dados: data };\n  } catch (erro) {\n    console.error('Erro:', erro);\n    return { sucesso: false, erro: erro.message };\n  }\n}\n\nSolução completa com tratamento de erros e boas práticas.`
    ];

    const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];

    return NextResponse.json(
      { result: randomResult },
      { status: 200 }
    );
  } catch (error) {
    console.error('Unexpected error in generate:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
