/**
 * =====================================================
 * CONTATO — INFORMAÇÕES + FORMULÁRIO
 * =====================================================
 *
 * Coluna esquerda: telefone, e-mail, endereço e horário.
 * Coluna direita: formulário (src/components/ContactForm.tsx).
 *
 * Dados editáveis em src/data/contact.ts (que herda de
 * src/config/site.ts).
 */

import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';
import { ContactForm } from './ContactForm';

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'Telefone',
    value: CONTACT.phones.map((p) => p.label).join('\n'),
    href: `tel:${CONTACT.phones[0].tel}`,
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: MapPin,
    label: 'Endereço',
    value: CONTACT.address,
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Horário',
    value: CONTACT.hours,
    href: undefined,
  },
];

export function Contact() {
  return (
    <section
      id="contato"
      className="relative scroll-mt-24 border-t border-gold/10 bg-onyx-deep py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Contato"
          title="Fale com o escritório"
          description="Envie sua mensagem ou agende um atendimento. Todos os contatos são tratados com total confidencialidade."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          {/* ------------------------------------------------ */}
          {/* Coluna esquerda — informações                    */}
          {/* ------------------------------------------------ */}
          <div className="space-y-4">
            {CONTACT_ITEMS.map((item, index) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.06] text-gold transition-colors duration-300 group-hover:bg-gold/10">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-steel">
                      {item.label}
                    </span>
                    <span className="mt-1 block whitespace-pre-line text-[15px] leading-relaxed text-ivory-soft">
                      {item.value}
                    </span>
                  </span>
                </>
              );

              return (
                <Reveal key={item.label} delay={index * 0.08}>
                  <div className="group flex rounded-2xl border border-gold/12 bg-onyx-card p-5 transition-all duration-300 hover:border-gold/35">
                    {item.href ? (
                      <a
                        href={item.href}
                        aria-label={`${item.label}: ${item.value}`}
                        className="flex w-full items-start gap-5"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex w-full items-start gap-5">{content}</div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* ------------------------------------------------ */}
          {/* Coluna direita — formulário                      */}
          {/* ------------------------------------------------ */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}