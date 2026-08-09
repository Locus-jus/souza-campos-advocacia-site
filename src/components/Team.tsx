/**
 * =====================================================
 * EQUIPE — CARDS DAS ADVOGADAS
 * =====================================================
 *
 * Cada card usa a foto correspondente em /public/images/team.
 * Nomes, biografias e especialidades em src/data/team.ts.
 *
 * COMO TROCAR A FOTO DA ADVOGADA:
 *   1. Substitua /public/images/team/advogada-1.svg (ou 2).
 *   2. Ajuste o caminho em src/config/images.ts.
 */

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { TEAM } from '@/data/team';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function Team() {
  return (
    <section id="equipe" className="relative scroll-mt-24 bg-onyx py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Equipe"
          title="Advocacia conduzida por mulheres"
          description="Especialistas comprometidas com o resultado de cada cliente — técnica, sensibilidade e presença feminina contemporânea."
        />

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {TEAM.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.15} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-gold/12 bg-onyx-card transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/35 hover:shadow-[0_24px_60px_rgba(0,0,0,.4)]">
                {/** Foto */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={`${member.name}, advogada do escritório Souza & Campos`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-onyx-deep/80 via-transparent to-transparent"
                  />
                  {/** Cargo na foto */}
                  <p className="absolute bottom-4 left-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold-pale">
                    {member.role} · OAB
                  </p>
                </div>

                {/** Conteúdo */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-medium text-ivory">{member.name}</h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-steel-light">{member.bio}</p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Especialidades de ${member.name}`}>
                    {member.specialties.map((specialty) => (
                      <li
                        key={specialty}
                        className="rounded-full border border-gold/25 px-3.5 py-1.5 text-xs tracking-wide text-gold-light"
                      >
                        {specialty}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={member.profileHref}
                    aria-label={`Ver perfil completo de ${member.name}`}
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:text-gold-pale"
                  >
                    Ver perfil
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}