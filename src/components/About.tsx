/**
 * =====================================================
 * SOBRE O ESCRITÓRIO
 * =====================================================
 *
 * Layout:
 *  - Esquerda: imagem institucional (as duas advogadas).
 *  - Direita: texto institucional + checklist de valores.
 *  - Rodapé: indicadores editáveis (stats).
 *
 * Conteúdo editável em src/data/about.ts.
 * Imagem editável em src/config/images.ts (ABOUT_IMAGE).
 */

import { BadgeCheck } from 'lucide-react';
import { ABOUT } from '@/data/about';
import { ABOUT_IMAGE } from '@/config/images';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { Img } from './Img';

export function About() {
  return (
    <section id="sobre" className="relative scroll-mt-24 bg-onyx py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:px-10">
        {/* ------------------------------------------------ */}
        {/* Imagem institucional (dupla de advogadas)         */}
        {/* ------------------------------------------------ */}
        <Reveal className="relative order-1">
          <div className="group relative aspect-[3/4] overflow-hidden rounded-[24px] border border-gold/15 bg-onyx-card sm:aspect-[3/4.2]">
            <Img
              src={ABOUT_IMAGE}
              alt="As duas advogadas do escritório Souza & Campos lado a lado, em retrato de estúdio com postura segura e acolhedora"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_30%] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
            {/* Moldura interna dourada */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-6 rounded-2xl border border-gold/30" />
          </div>
        </Reveal>

        {/* ------------------------------------------------ */}
        {/* Conteúdo institucional                            */}
        {/* ------------------------------------------------ */}
        <div className="flex flex-col justify-center">
          <SectionHeader
            align="left"
            eyebrow={ABOUT.eyebrow}
            title={ABOUT.title}
            className="mb-8"
          />

          <Reveal className="mb-8 space-y-5">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[17px] leading-relaxed text-steel-light">
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Checklist de valores */}
          <Reveal className="mb-10">
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2" aria-label="Valores do escritório">
              {ABOUT.values.map((value) => (
                <li key={value} className="flex items-center gap-3 text-[15px] text-ivory-soft/90">
                  <BadgeCheck className="h-[18px] w-[18px] shrink-0 text-gold" aria-hidden="true" />
                  {value}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}