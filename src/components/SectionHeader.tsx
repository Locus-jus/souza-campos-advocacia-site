'use client';

/**
 * =====================================================
 * SECTION HEADER — Cabeçalho padrão de seções
 * =====================================================
 *
 * Exibe o rótulo superior (eyebrow), título em serifada
 * e descrição opcional, com espaçamento e hierarquia
 * tipográfica coerentes em todo o site.
 */

import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <Reveal className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {/** Rótulo dourado com linha decorativa. */}
      <p className={cn('mb-5 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-gold', centered && 'justify-center')}>
        <span aria-hidden="true" className={cn('h-px w-10 bg-gold/60', centered && 'order-1')} />
        <span className={centered ? 'order-2' : ''}>{eyebrow}</span>
        {centered ? (
          <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
        ) : (
          <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
        )}
      </p>

      {/** Título serifado premium. */}
      <h2 className="font-display text-4xl font-medium leading-tight text-ivory sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>

      {/** Descrição opcional. */}
      {description && (
        <p className={cn('mt-6 text-lg leading-relaxed text-steel-light', centered && 'mx-auto max-w-2xl')}>
          {description}
        </p>
      )}
    </Reveal>
  );
}