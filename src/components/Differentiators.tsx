/**
 * =====================================================
 * DIFERENCIAIS — FAIXA ESCURA DE DESTAQUE
 * =====================================================
 *
 * Ícones lineares minimalistas em dourado.
 * Conteúdo editável em src/data/differentiators.ts.
 */

import { Handshake, Scale, ShieldCheck, MessageSquareText, type LucideIcon } from 'lucide-react';
import { DIFFERENTIATORS, type DifferentiatorKey } from '@/data/differentiators';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

/** Mapa chave (data) -> ícone Lucide. */
const ICONS: Record<DifferentiatorKey, LucideIcon> = {
  handshake: Handshake,
  balance: Scale,
  shield: ShieldCheck,
  msg: MessageSquareText,
};

export function Differentiators() {
  return (
    <section
      id="diferenciais"
      className="relative scroll-mt-24 overflow-hidden border-y border-gold/10 bg-onyx-deep py-20 sm:py-28 lg:py-32"
    >
      {/** Detalhe decorativo sutil no canto (linhas douradas). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/10"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Diferenciais"
          title="Um padrão de cuidado em cada detalhe"
          description="O que faz do Souza & Campos uma escolha diferente para quem busca segurança jurídica real."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((differential, index) => {
            const Icon = ICONS[differential.key];
            return (
              <Reveal key={differential.key} delay={index * 0.1} className="h-full">
                <div className="group flex h-full flex-col rounded-[24px] border border-gold/12 bg-onyx-deep p-7 transition-all duration-500 hover:border-gold/40 hover:bg-onyx-card">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors duration-500 group-hover:bg-gold/10">
                    <Icon className="h-5.5 w-5.5" strokeWidth={1.4} aria-hidden="true" />
                  </div>

                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.26em] text-steel">
                    0{index + 1}
                  </p>
                  <h3 className="font-display text-xl font-medium text-ivory">
                    {differential.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel-light">
                    {differential.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}