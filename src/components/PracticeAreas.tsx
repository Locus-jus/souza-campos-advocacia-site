/**
 * =====================================================
 * ÁREAS DE ATUAÇÃO — 6 CARDS PREMIUM
 * =====================================================
 *
 * Estilo dos cards:
 *  bg #121417 · border rgba(199,154,62,.14) · radius 24px
 *  hover: lift (-6px) + borda dourada + sombra profunda.
 *
 * Conteúdo editável em src/data/practice-areas.ts.
 */

import {
  Scale,
  Briefcase,
  Users,
  ShoppingCart,
  Landmark,
  FileSignature,
  HandCoins,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { PRACTICE_AREAS, type PracticeAreaKey } from '@/data/practice-areas';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

/** Mapa chave (data) -> ícone Lucide. Se adicionar aqui, ajuste as chaves. */
const ICONS: Record<PracticeAreaKey, LucideIcon> = {
  civil: Scale,
  trabalho: Briefcase,
  familia: Users,
  consumidor: ShoppingCart,
  consultoria: Landmark,
  contratos: FileSignature,
  previdenciario: HandCoins,
};

export function PracticeAreas() {
  return (
    <section
      id="areas-de-atuacao"
      className="relative scroll-mt-24 border-y border-gold/10 bg-onyx-deep py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Áreas de Atuação"
          title="Especialidades com profundidade jurídica"
          description="Seis frentes de atuação conduzidas com técnica, estratégia e o cuidado que cada caso exige."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRACTICE_AREAS.map((area, index) => {
            const Icon = ICONS[area.key];
            return (
              <Reveal key={area.key} delay={(index % 3) * 0.12} className="h-full">
                <article
                  className="group flex h-full flex-col rounded-[24px] border border-[rgba(199,154,62,.14)] bg-onyx-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-[rgba(199,154,62,.45)] hover:shadow-[0_24px_60px_rgba(0,0,0,.35)]"
                >
                  {/** Ícone em selo minimalista */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/[0.06] text-gold transition-colors duration-500 group-hover:border-gold/50 group-hover:bg-gold/[0.1]">
                    <Icon className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-2xl font-medium text-ivory">{area.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-steel-light">
                    {area.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-[13.5px] text-ivory-soft/80">
                    {area.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contato"
                    aria-label={`Consultar sobre ${area.title}`}
                    className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:text-gold-pale"
                  >
                    Consultar
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}