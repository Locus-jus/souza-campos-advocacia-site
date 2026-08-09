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
    bio: 'Cofundadora do escritório Souza & Campos, onde exerce sua atuação com excelência e dedicação. Especialista em Direito Previdenciário e Direito do Trabalho, construiu uma carreira sólida marcada pela busca constante de soluções jurídicas eficazes e pela defesa dos direitos de seus clientes. Reconhecida por sua competência técnica e postura ética, Maralisa acredita que a advocacia deve ser exercida com responsabilidade social e sensibilidade humana, oferecendo não apenas respaldo jurídico, mas também segurança e confiança em momentos decisivos.',
    specialties: ['Direito Previdenciário', 'Direito do Trabalho', 'Direito Civil'],
    profileHref: '#contato',
  },
  {
    id: 2,
    name: 'Cinara Campos',
    role: 'Advogada · Co-fundadora',
    photo: TEAM_IMAGE_2,
    bio: 'Cofundadora do escritório Souza & Campos, onde atua com dedicação e excelência na defesa dos interesses de seus clientes. Especialista em Direito do Trabalho e Direito Civil, construiu uma trajetória sólida marcada pela busca constante de soluções jurídicas eficazes e personalizadas. Sua visão é de que a advocacia deve unir rigor técnico e sensibilidade humana, oferecendo não apenas respaldo jurídico, mas também segurança e tranquilidade diante dos desafios legais.',
    specialties: ['Direito do Trabalho', 'Direito Civil'],
    profileHref: '#contato',
  },
];