/**
 * =====================================================
 * EQUIPE — CARDS DE ADVOGADAS
 * =====================================================
 *
 * COMO EDITAR:
 *  - Aqui ficam nome, cargo, biografia, especialidades
 *    e a referência da foto (importada de config/images).
 *  - As fotos (advogada-1 / advogada-2) são trocadas em
 *    src/config/images.ts e no diretório /public/images/team.
 */

import { TEAM_IMAGE_1, TEAM_IMAGE_2 } from '@/config/images'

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
    name: 'Dra. Mariana Souza',
    role: 'Advogada',
    photo: TEAM_IMAGE_1,
    bio: 'Fundadora do escritório, com experiência em Direito Civil, Família e contratos. Conduz os casos com escuta atenta, estratégia precisa e confiança.',
    specialties: ['Direito Civil', 'Direito de Família', 'Contratos'],
    profileHref: '#contato',
  },
  {
    id: 2,
    name: 'Dra. Camila Campos',
    role: 'Advogada',
    photo: TEAM_IMAGE_2,
    bio: 'Especialista em relações de trabalho e direito do consumidor. Defende com rigor técnico e olhar humano, buscando sempre o melhor desfecho para cada cliente.',
    specialties: ['Direito do Trabalho', 'Direito do Consumidor', 'Consultoria'],
    profileHref: '#contato',
  },
];