'use client';

/**
 * =====================================================
 * CONTACT FORM — FORMULÁRIO DE CONTATO (CLIENT)
 * =====================================================
 *
 * Campos: Nome, E-mail, Telefone, Área de interesse, Mensagem.
 *
 * OBSERVAÇÃO IMPORTANTE:
 *  - Por padrão este formulário NÃO envia e-mail (demo).
 *  - Para produção, conecte um provedor de envio (Resend,
 *    Formspree, API própria, etc.) no manipulador onSubmit.
 */

import { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { CONTACT } from '@/data/contact';

const inputBase =
  'w-full rounded-xl border border-gold/20 bg-onyx-deep px-4 py-3.5 text-[15px] text-ivory placeholder:text-steel/70 transition-all duration-300 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold';
const labelBase = 'mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-steel-light';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // TODO: integrar backend/espelhamento de e-mail aqui.
    console.log('Contato Souza & Campos:', Object.fromEntries(data));

    setStatus('sending');
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus('sent');
    form.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-gold/15 bg-onyx-card p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Nome */}
        <div>
          <label htmlFor="contact-name" className={labelBase}>
            Nome
          </label>
          <input
            id="contact-name"
            name="nome"
            type="text"
            required
            autoComplete="name"
            placeholder="Seu nome completo"
            className={inputBase}
          />
        </div>

        {/* E-mail */}
        <div>
          <label htmlFor="contact-email" className={labelBase}>
            E-mail
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="voce@email.com"
            className={inputBase}
          />
        </div>

        {/* Telefone */}
        <div>
          <label htmlFor="contact-phone" className={labelBase}>
            Telefone
          </label>
          <input
            id="contact-phone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            placeholder="(00) 00000-0000"
            className={inputBase}
          />
        </div>

        {/* Área de interesse */}
        <div>
          <label htmlFor="contact-area" className={labelBase}>
            Área de interesse
          </label>
          <select id="contact-area" name="area" required className={inputBase} defaultValue="">
            <option value="" disabled>
              Selecione uma área
            </option>
            {CONTACT.areaOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Mensagem */}
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelBase}>
            Mensagem
          </label>
          <textarea
            id="contact-message"
            name="mensagem"
            rows={5}
            required
            placeholder="Conte brevemente como podemos ajudar..."
            className={`${inputBase} resize-y`}
          />
        </div>
      </div>

      {/* Feedback de envio */}
      <div className="mt-7">
        {status === 'sent' ? (
          <p
            role="status"
            className="mb-5 flex items-center gap-2.5 rounded-xl border border-gold/30 bg-gold/[0.08] px-4 py-3 text-sm text-gold-pale"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            Mensagem enviada com sucesso. Retornaremos em breve.
          </p>
        ) : (
          <p className="mb-5 text-xs leading-relaxed text-steel">
            Seus dados estão protegidos e serão tratados com sigilo, em conformidade com a LGPD.
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          aria-label="Enviar mensagem para o escritório"
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-onyx shadow-[0_16px_40px_-12px_rgba(199,154,62,.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-pale disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Enviando...
            </>
          ) : (
            <>
              Enviar mensagem
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}