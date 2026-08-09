/**
 * =====================================================
 * HOME — PÁGINA ÚNICA INSTITUCIONAL
 * =====================================================
 *
 * Ordem das seções (âncoras do menu):
 *   1. Hero          (#inicio)
 *   2. Sobre         (#sobre)
 *   3. Áreas (6)     (#areas-de-atuacao)
 *   4. Equipe        (#equipe)
 *   5. Diferenciais  (#diferenciais)
 *   6. Contato       (#contato)
 */

import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { PracticeAreas } from '@/components/PracticeAreas';
import { Team } from '@/components/Team';
import { Differentiators } from '@/components/Differentiators';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Team />
      <Differentiators />
      <Contact />
    </>
  );
}