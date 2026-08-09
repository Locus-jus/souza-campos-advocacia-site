# Souza & Campos — Advocacia e Consultoria Jurídica

Website institucional premium para o escritório **Souza & Campos**, construído com
**Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** e
**Lucide React**.

Direção criativa: *boutique jurídico premium* — preto profundo + dourado metálico,
tipografia serifada de alto contraste, fotografia editorial e animações discretas.

## Stack

| Camada      | Tecnologia                                   |
| ----------- | -------------------------------------------- |
| Framework   | Next.js 15 (App Router, Turbopack)          |
| Linguagem   | TypeScript                                  |
| Estilo      | Tailwind CSS v4 (`@theme`)                  |
| Animação    | Framer Motion                                |
| Ícones      | Lucide React                                 |
| SEO         | Metadata, sitemap.xml, robots.txt, Schema.org (LegalService), Open Graph |

## Estrutura

```
/public/images
  /hero        hero-main.svg          → foto principal do Hero
  /team        dupla-advogadas.svg    → seção Sobre
               advogada-1.svg         → equipe (sócia 1)
               advogada-2.svg         → equipe (sócia 2)
  /logo        logo-souza-campos.svg  → logotipo estático
/src
  /app          — layout, página, sitemap, robots, ícones
  /components   — Header, Hero, About, PracticeAreas, Team, Differentiators, Contact, Footer
  /config       — site.ts (dados institucionais) · images.ts (caminhos das imagens)
  /data         — about · practice-areas · team · differentiators · contact · navigation
  /lib          — utils (cn) · animations (variants Framer Motion)
  /styles       — globals.css (tema/paleta)
/scripts        — generate-placeholders.mjs (gera os SVG de fotografia)
```

## Como editar conteúdos

O projeto foi desenhado para que **não seja necessário tocar em componentes** para
editar conteúdo:

- **Dados institucionais** (telefone, e-mail, endereço, horário, URL): `src/config/site.ts`
- **Caminhos das imagens**: `src/config/images.ts`
- **Texto "Sobre" e indicadores**: `src/data/about.ts`
- **Áreas de atuação**: `src/data/practice-areas.ts`
- **Equipe** (nomes, bios, especialidades): `src/data/team.ts`
- **Diferenciais**: `src/data/differentiators.ts`
- **Contato / opções do formulário**: `src/data/contact.ts`
- **Menu**: `src/data/navigation.ts`

## Colocando as fotos reais

As imagens atuais são *placeholders* estilizados (gerados por
`scripts/generate-placeholders.mjs`). Para usar fotos reais:

1. Substitua os arquivos em `/public/images` (Hero: retrato vertical, min. 1600×2000;
   Equipe: retratos; Sobre: foto das duas advogadas).
2. Atualize os caminhos em `src/config/images.ts`.
3. Prefira os mesmos nomes de arquivo para não quebrar referências internas.

## Como rodar

```bash
npm install
npm run dev       # desenvolvimento → http://localhost:3000
npm run build     # build de produção
npm run lint      # lint (ESLint config Next)
```

## Publicação

Configurável em `src/config/site.ts` (metadata, sitemap, robots e Schema.org usam a URL
definida em `SITE.url`). Publicável em qualquer plataforma que suporte Next.js
(Vercel, Netlify, Render, etc.).

---

© {site.year} Souza & Campos — Advocacia e Consultoria Jurídica