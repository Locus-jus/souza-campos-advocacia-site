/**
 * =====================================================
 * EQUIPE — CARDS DAS CO-FUNDADORAS
 * =====================================================
 *
 * COMO EDITAR:
 *  - Aqui ficam nome, cargo, biografia, especialidades
 *    e a referência da foto (importada de config/images).
 *  - As fotos (advogada-1 / advogada-2) são trocadas em
 *    src/config/images.ts e no diretório /public/images/team.
 */

import { TEAM_IMAGE_1, TEAM_IMAGE_2 } from '@/config/images';

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  photo: string;
  bio: string;
  specialties: string[];
  /** Texto do botão "Ver perfil" — pode virar link externo do LinkedIn/CNPq. */
  profileHref: string;
};

export const TEAM: TeamMember[] = [
  {
    id: 1,
    name: 'Maralisa Souza',
    role: 'Advogada · Co-fundadora',
    photo: TEAM_IMAGE_1,
    bio: 'Co-fundadora do escritório, especialista em Direito Previdenciário com experiência em Direito Civil e Família. Conduz os casos com escuta atenta, estratégia precisa e confiança.',
    specialties: ['Direito Previdenciário', 'Direito Civil', 'Direito de Família'],
    profileHref: '#contato',
  },
  {
    id: 2,
    name: 'Cinara Campos',
    role: 'Advogada · Co-fundadora',
    photo: TEAM_IMAGE_2,
    bio: 'Co-fundadora especialista em Direito do Trabalho. Atua com rigor técnico e olhar humano, buscando sempre o melhor desfecho para cada cliente.',
    specialties: ['Direito do Trabalho', 'Direito do Consumidor', 'Previdência'],
    profileHref: '#contato',
  },
];