'use client';

/**
 * =====================================================
 * HERO — CAPA EDITORIAL (A PRIMEIRA IMPRESSÃO DO SITE)
 * =====================================================
 *
 * Layout desktop:
 *  - 45% conteúdo textual / 55% imagem (grid).
 *  - Overlay obrigatório: gradiente horizontal que escurece
 *    a extremidade do conteúdo e revela a foto à direita.
 *
 * Layout mobile:
 *  - Imagem no topo, texto abaixo, botões empilhados.
 *
 * A IMAGEM é controlada por HERO_IMAGE (src/config/images.ts).
 */

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { HERO_IMAGE } from '@/config/images';
import { stagger, fadeUp } from '@/lib/animations';

const OVERLAY_DESKTOP =
  'linear-gradient(90deg, rgba(0,0,0,.88) 0%, rgba(0,0,0,.72) 35%, rgba(0,0,0,.38) 100%)';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col bg-onyx lg:grid lg:grid-cols-[45fr_55fr] lg:bg-onyx-deep"
    >
      {/** ------------------------------------------------ */}
      {/** Bloco da imagem (mobile: topo; desktop: direita) */}
      {/** ------------------------------------------------ */}
      <div className="relative order-1 h-[58vh] min-h-[380px] lg:order-2 lg:h-auto lg:min-h-0">
        <Image
          src={HERO_IMAGE}
          alt="Advogada em retrato de estúdio, em pé com os braços cruzados, transmitindo confiança e acolhimento"
          fill
          priority
          fetchPriority="high"
          quality={92}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-[62%_18%]"
        />

        {/* Overlay mobile (de baixo para cima). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/75 lg:hidden"
        />

        {/* Overlay desktop obrigatório (da esquerda para a direita). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{ background: OVERLAY_DESKTOP }}
        />
      </div>

      {/** ------------------------------------------------ */}
      {/** Conteúdo textual (mobile: abaixo; desktop: 45%)  */}
      {/** ------------------------------------------------ */}
      <div className="relative z-10 order-2 flex flex-1 flex-col items-start justify-center px-5 pb-24 pt-10 sm:px-8 lg:order-1 lg:min-h-screen lg:px-[7vw] lg:pb-12 lg:pr-10">
        <motion.div
          variants={stagger(0.14, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-2xl"
        >
          {/* Rótulo: representação discreta da marca */}
          <motion.p
            variants={fadeUp}
            className="mb-7 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.32em] text-gold"
          >
            <span aria-hidden="true" className="h-px w-12 bg-gold/70" />
            Advocacia e Consultoria Jurídica
          </motion.p>

          {/* Headline (título principal) */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl xl:text-[4.4rem]"
          >
            Advocacia{' '}
            <span className="italic text-gold-pale">estratégica</span> com excelência
            técnica e atendimento&nbsp;personalizado.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-lg leading-relaxed text-steel-light"
          >
            Soluções jurídicas em Direito Civil, Direito do Trabalho e Consultoria
            Jurídica, conduzidas com ética, precisão técnica e compromisso real com os
            resultados.
          </motion.p>

          {/* Botões */}
          <motion.div
            variants={fadeUp}
            className="mt-11 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-onyx shadow-[0_16px_40px_-12px_rgba(199,154,62,.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-pale"
            >
              Agendar Atendimento
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold/60 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-gold transition-all duration-300 hover:border-gold-pale hover:bg-gold/10"
            >
              Conhecer o Escritório
            </a>
          </motion.div>
        </motion.div>

        {/* Indicador discreto de rolagem (desktop) */}
        <motion.a
          href="#sobre"
          aria-label="Rolar para a seção Sobre o escritório"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-[7vw] hidden items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-steel transition-colors hover:text-gold-pale lg:flex"
        >
          <span aria-hidden="true" className="inline-block h-8 w-px overflow-hidden bg-gradient-to-b from-transparent via-gold/40 to-gold-pale" />
          Explorar
        </motion.a>
      </div>
    </section>
  );
}