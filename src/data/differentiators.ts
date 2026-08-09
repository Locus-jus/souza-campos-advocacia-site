/**
 * =====================================================
 * DIFERENCIAIS — FAIXA ESCURA DESTAQUE
 * =====================================================
 *
 * COMO EDITAR:
 *  - Adicione/remova diferenciais livremente.
 *  - "icon" aceita: handshake | balance | shield | msg
 *    (nome dos ícones lineares em src/components/Differentiators.tsx).
 */

export type DifferentiatorKey = 'handshake' | 'shield' | 'msg' | 'balance';

export type Differentiator = {
  key: DifferentiatorKey;
  title: string;
  description: string;
};

export const DIFFERENTIATORS: Differentiator[] = [
  {
    key: 'handshake',
    title: 'Atendimento personalizado',
    description:
      'Cada caso é único e recebe atenção dedicada — do primeiro contato ao resultado final.',
  },
  {
    key: 'balance',
    title: 'Estratégia processual',
    description:
      'Análise técnica apurada e plano de ação estratégico para proteger seus interesses.',
  },
  {
    key: 'shield',
    title: 'Transparência na condução',
    description:
      'Acompanhamento claro de cada etapa, com honestidade sobre riscos, prazos e custos.',
  },
  {
    key: 'msg',
    title: 'Comunicação clara e acessível',
    description:
      'Linguagem simples e direta, para que você entenda cada decisão do seu processo.',
  },
];