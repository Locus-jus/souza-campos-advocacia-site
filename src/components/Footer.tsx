/**
 * =====================================================
 * FOOTER — RODAPÉ INSTITUCIONAL
 * =====================================================
 *
 * Fundo preto absoluto, com logotipo, links rápidos,
 * contatos, copyright e o aviso ético da OAB.
 *
 * Conteúdo editável em src/config/site.ts.
 */

import { Phone, Mail, MapPin } from 'lucide-react';
import { SITE } from '@/config/site';
import { NAVIGATION } from '@/data/navigation';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/15 bg-black">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Topo do rodapé */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1.2fr]">
          {/* Marca e texto institucional */}
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-steel-light">
              Advocacia estratégica com excelência técnica, ética e atendimento
              realmente personalizado. Confiança construída caso a caso.
            </p>
          </div>

          {/* Links rápidos */}
          <nav aria-label="Links do rodapé">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Navegação
            </h3>
            <ul className="space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-steel-light transition-colors duration-300 hover:text-gold-pale"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Contato
            </h3>
            <ul className="space-y-4 text-sm text-steel-light">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {SITE.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="transition-colors hover:text-gold-pale"
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-gold-pale"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="whitespace-pre-line text-steel-light">{SITE.address}</span>
              </li>
            </ul>
          </div>

          {/* Horário + aviso */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Atendimento
            </h3>
            <p className="text-sm leading-relaxed text-steel-light">{SITE.hours}</p>

            <div className="mt-8 border-t border-gold/10 pt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Aviso ético — OAB
              </h4>
              <p className="text-xs leading-relaxed text-steel">
                Este site tem caráter meramente informativo e não constitui publicidade de
                serviços advocatícios, nos termos do Estatuto da OAB, do Código de Ética e
                Disciplina e do Provimento nº 205/2021 do CFOAB.
              </p>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-steel sm:flex-row">
          <p>
            © {year} {SITE.name} — Todos os direitos reservados.
          </p>
          <p className="uppercase tracking-[0.22em]">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}