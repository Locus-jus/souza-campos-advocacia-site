'use client';

/**
 * =====================================================
 * HEADER — MENU FIXO / STICKY
 * =====================================================
 *
 * Comportamento:
 *  - Transparente sobre o Hero.
 *  - Após o scroll ganha fundo preto translúcido com
 *    backdrop-blur e borda inferior dourada sutil.
 *  - No mobile abre menu hambúrguer animado.
 *
 * A lista de links vem de src/data/navigation.ts.
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAVIGATION } from '@/data/navigation';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /** Detecta scroll para alternar o estilo visual do header. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /** Fecha menu com ESC e trava o scroll do body quando abre. */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-gold/20 bg-onyx-deep/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
        {/* Marca */}
        <a
          href="#inicio"
          aria-label="Souza & Campos — voltar ao topo"
          className="shrink-0"
        >
          <Logo />
        </a>

        {/* Navegação desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {NAVIGATION.map((item) => (
            <a
              key={`${item.label}-${item.href}`}
              href={item.href}
              className="group relative text-sm font-medium tracking-wide text-ivory-soft/90 transition-colors duration-300 hover:text-gold-pale"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-0 bg-gold-pale transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}
          <a
            href="https://wa.me/5531979215992?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20atendimento."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-onyx transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-pale"
          >
            Conversar no WhatsApp
          </a>
        </nav>

        {/* Botão menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:border-gold-pale lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full border-t border-gold/15 bg-onyx-deep/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-5 py-6">
              {NAVIGATION.map((item, index) => (
                <motion.li
                  key={`${item.label}-${item.href}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.3 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-white/5 py-4 text-base font-medium text-ivory-soft transition-colors hover:text-gold-pale"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-6">
                <a
                  href="https://wa.me/5531979215992?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20atendimento."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block w-full rounded-full bg-gold px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wider text-onyx transition-colors hover:bg-gold-pale"
                >
                  Conversar no WhatsApp
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}