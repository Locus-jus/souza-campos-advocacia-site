'use client';

/**
 * =====================================================
 * HERO — CAPA EDITORIAL COM IMAGEM DE FUNDO
 * =====================================================
 *
 * A imagem ocupa TODO o fundo do hero (efeito
 * cinematográfico), com o overlay escuro que garante a
 * leitura do texto à esquerda.
 *
 * COMO TROCAR A IMAGEM DE FUNDO:
 *   1. Coloque sua foto em  /public/images/hero/
 *      (preferência: retrato vertical, resolução
 *      mínima 1600x2000px, fundo neutro).
 *   2. Atualize o caminho em  src/config/images.ts
 *      (constante HERO_IMAGE). Nada mais a alterar.
 */

import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { HERO_IMAGE } from '@/config/images';
import { stagger, fadeUp } from '@/lib/animations';
import { Img } from './Img';
import { SITE } from '@/config/site';

const OVERLAY_DESKTOP =
  'linear-gradient(90deg, rgba(0,0,0,.92) 0%, rgba(0,0,0,.78) 42%, rgba(0,0,0,.32) 100%)';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col overflow-hidden bg-onyx"
    >
      {/** -------------------------------------------------- */}
      {/** IMAGEM DE FUNDO (editável em src/config/images.ts) */}
      {/** -------------------------------------------------- */}
      <div className="absolute inset-0">
        <Img
          src={HERO_IMAGE}
          alt="Advogada em retrato de estúdio, em pé com os braços cruzados, transmitindo confiança e acolhimento"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[62%_12%]"
        />

        {/* Overlay desktop obrigatório (gradiente da esquerda p/ direita). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{ background: OVERLAY_DESKTOP }}
        />

        {/*
         * Overlay mobile: reforça o escurecimento no topo e
         * na base para manter o texto legível em tela pequena.
         */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/90 lg:hidden"
        />
      </div>

      {/** -------------------------------------------------- */}
      {/* Conteúdo textual (45% do layout no desktop)          */}
      {/** -------------------------------------------------- */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-5 pb-24 pt-32 sm:px-8 lg:px-10 lg:pb-16 lg:pt-28">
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
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de agendar um atendimento.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-onyx shadow-[0_16px_40px_-12px_rgba(199,154,62,.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-pale"
            >
              Conversar no WhatsApp
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold/60 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-gold transition-all duration-300 hover:border-gold-pale hover:bg-gold/10"
            >
              Conhecer o Escritório
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicador discreto de rolagem (desktop) */}
      <motion.a
        href="#sobre"
        aria-label="Rolar para a seção Sobre o escritório"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-[3vw] z-10 hidden items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-steel transition-colors hover:text-gold-pale sm:flex lg:left-[4vw]"
      >
        <span
          aria-hidden="true"
          className="inline-block h-8 w-px bg-gradient-to-b from-transparent via-gold/40 to-gold-pale"
        />
        Explorar
      </motion.a>
    </section>
  );
}