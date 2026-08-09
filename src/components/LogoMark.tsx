/**
 * =====================================================
 * LOGO MARK — SÍMBOLO DA MARCA (SVG INLINE)
 * =====================================================
 *
 * DESCRIÇÃO OFICIAL:
 *  - Três pilares verticais dourados, geometria reta e
 *    minimalista. O pilar central possui ligeiro destaque.
 *  - Acima, duas linhas curvas horizontais formando um
 *    arco elíptico sofisticado, que remete à coluna da
 *    justiça, ao tribunal moderno e à solidez institucional.
 *
 * COMO EDITAR A COR: ajuste o gradiente "goldBrand" abaixo.
 */

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="goldBrand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0BE74" />
          <stop offset="55%" stopColor="#D4AE5A" />
          <stop offset="100%" stopColor="#C79A3E" />
        </linearGradient>
      </defs>

      {/** Arco elíptico superior — linha externa. */}
      <path
        d="M42 74 Q 70 6 98 74"
        stroke="url(#goldBrand)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/** Arco elíptico superior — linha interna. */}
      <path
        d="M49 74 Q 70 16 91 74"
        stroke="url(#goldBrand)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/** Pilar esquerdo. */}
      <rect x="41" y="60" width="10" height="46" rx="3" stroke="url(#goldBrand)" strokeWidth="3" />
      {/** Pilar central — destaque (mais alto e mais largo). */}
      <rect x="65" y="52" width="10" height="54" rx="3" fill="url(#goldBrand)" />
      {/** Pilar direito. */}
      <rect x="89" y="60" width="10" height="46" rx="3" stroke="url(#goldBrand)" strokeWidth="3" />

      {/** Base que ancora os pilares. */}
      <rect x="37" y="110" width="66" height="2.5" rx="1.25" fill="url(#goldBrand)" opacity="0.85" />
    </svg>
  );
}