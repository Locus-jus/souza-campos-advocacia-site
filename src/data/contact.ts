/**
 * =====================================================
 * CONTATO — INFORMAÇÕES E FORMULÁRIO
 * =====================================================
 *
 * COMO EDITAR:
 *  - phone/email/address/hours são usados na coluna
 *    esquerda da seção Contato (e no Footer).
 *  - Os valores de "phone" e "email" também alimentam
 *    o header (links tel:/mailto:).
 *  - "areaOptions" alimenta o select do formulário.
 */

import { SITE } from '@/config/site';

export type ContactOption = {
  value: string;
  label: string;
};

export const CONTACT = {
  eyebrow: 'Contato',
  title: 'Fale com o escritório',
  subtitle:
    'Envie sua mensagem ou agende um atendimento. Retomamos o contato com total confidencialidade e responsabilidade.',

  /** Fonte única para os dados de contato (config/site.ts). */
  phone: SITE.phone,
  phoneLabel: SITE.phoneLabel,
  email: SITE.email,
  address: SITE.address,
  hours: SITE.hours,

  /** Opções do campo "Área de interesse" do formulário. */
  areaOptions: [
    { value: 'direito-civil', label: 'Direito Civil' },
    { value: 'direito-trabalho', label: 'Direito do Trabalho' },
    { value: 'direito-familia', label: 'Direito de Família' },
    { value: 'direito-consumidor', label: 'Direito do Consumidor' },
    { value: 'consultoria', label: 'Consultoria Jurídica' },
    { value: 'contratos', label: 'Contratos e Obrigações' },
    { value: 'previdenciario', label: 'Direito Previdenciário' },
    { value: 'outros', label: 'Outra área / Não sei' },
  ] as ContactOption[],
} as const;