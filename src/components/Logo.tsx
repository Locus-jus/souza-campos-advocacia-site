/**
 * =====================================================
 * LOGO — MARCA + TIPOGRAFIA (SOUZA & CAMPOS)
 * =====================================================
 *
 * Regras oficiais de apresentação:
 *  - SOUZA  -> branco suave (text-ivory)
 *  - &      -> dourado metálico (text-gold)
 *  - CAMPOS -> branco suave (text-ivory)
 *
 * COMO USAR:
 *   <Logo variant="horizontal" />  -> Header (símbolo à esquerda)
 *   <Logo variant="stacked" />     -> Footer / centralizado
 */

import { cn } from '@/lib/utils';
import { SITE } from '@/config/site';
import { Img } from './Img';

type LogoProps = {
  variant?: 'horizontal' | 'stacked';
  className?: string;
};

export function Logo({ variant = 'horizontal', className }: LogoProps) {
  const stacked = variant === 'stacked';

  return (
    <span
      className={cn('inline-flex items-center', stacked ? 'flex-col gap-4' : 'gap-3.5', className)}
    >
      <Img
        src="/images/logo/logo-souza-campos.jpeg"
        alt="Souza & Campos"
        width={1280}
        height={1280}
        className={cn('h-12 w-12 shrink-0 rounded-sm object-contain', stacked && 'h-14 w-14')}
      />

      <span
        className={cn(
          'flex flex-col',
          stacked ? 'items-center text-center' : 'items-start'
        )}
      >
        {/** Wordmark com as cores oficiais. */}
        <span className="font-display text-xl font-semibold leading-none tracking-[0.18em] text-ivory">
          SOUZA <span className="text-gold">&amp;</span> CAMPOS
        </span>

        {/** Linha institucional (caixa alta, tracking extremo). */}
        <span className="mt-2 text-[9px] font-medium uppercase tracking-[0.42em] text-steel">
          {SITE.tagline}
        </span>
      </span>
    </span>
  );
}