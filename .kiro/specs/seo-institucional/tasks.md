# Tasks — SEO Técnico do Site Institucional

## Fundação

- [x] 1. Criar `src/lib/seo/metadata.ts` com helper `buildMetadata()`
  - Critério: função exportada, tipada com `BuildMetadataInput`, retorna `Metadata` do Next.js com `title`, `description`, `alternates.canonical`, `openGraph` e `twitter` preenchidos
- [x] 2. Criar `src/lib/seo/address.ts` com a constante de endereço físico da empresa
  - Critério: exporta `COMPANY_ADDRESS` do tipo `LocalBusinessAddress` com os campos `streetAddress`, `addressLocality`, `addressRegion`, `postalCode` e `addressCountry` preenchidos; reutilizável por `fale-conosco` e `mapa`
- [x] 3. Criar `src/lib/seo/jsonld.ts` com helpers `buildOrganizationJsonLd()`, `buildBreadcrumbJsonLd()` e `buildLocalBusinessJsonLd()`
  - Critério: `buildLocalBusinessJsonLd()` retorna `null` e emite `console.warn` quando `address` é `null` ou tem algum campo vazio; `buildBreadcrumbJsonLd()` gera `ListItem` com `position` sequencial a partir de 1
- [x] 4. Configurar `metadataBase`, `title.template` e JSON-LD `Organization` em `app/layout.tsx`
  - Critério: `metadataBase` usa `NEXT_PUBLIC_SITE_URL` ou fallback; `title.template` no formato `"%s | Innovatech Telecom"`; script `<application/ld+json>` com `Organization` presente no HTML; validar no Rich Results Test
- [x] 5. Criar `app/sitemap.ts` cobrindo todas as rotas públicas estáticas e entradas dinâmicas de produtos
  - Critério: inclui `/`, `/quem-somos`, `/servicos`, `/fale-conosco`, `/produtos` e `/mapa`; itera `products[]` e adiciona uma entrada por slug; `lastModified` definido para todas as entradas
- [x] 6. Criar `app/robots.ts` referenciando o sitemap e bloqueando `/api/`
  - Critério: `Disallow: /api/`; `Sitemap:` aponta para a URL absoluta do sitemap; acessível em `/robots.txt` após build

## Por template

- [x] 7. Home (`app/page.tsx`) — metadata estática via `buildMetadata()` + confirmar `priority` no hero
  - Critério: `title`, `description`, `canonical` (`/`), tags OG e Twitter presentes no HTML; imagem `/homepage_banner.png` com `priority`; verificar via `next build` + view-source
- [x] 8. Quem Somos (`app/quem-somos/page.tsx`) — metadata estática + `BreadcrumbList` JSON-LD (Home → Quem Somos)
  - Critério: metadata completa; script JSON-LD com `BreadcrumbList` de 2 itens presente no HTML; validar no Rich Results Test
- [x] 9. Serviços — lista (`app/servicos/page.tsx`) — metadata estática + `BreadcrumbList` JSON-LD (Home → Serviços)
  - Critério: metadata completa; script JSON-LD com `BreadcrumbList` de 2 itens presente no HTML; validar no Rich Results Test
- [x] 10. Produtos — lista (`app/produtos/page.tsx`) — metadata estática via `buildMetadata()` com `canonicalPath: "/produtos"`
  - Critério: canonical fixo em `/produtos` sem query params; metadata completa; verificar via `next build` + view-source
- [x] 11. Produtos — detalhe (`app/produtos/[slug]/page.tsx`) — `generateMetadata` dinâmica + `BreadcrumbList` JSON-LD (Home → Produtos → [nome])
  - Critério: `generateMetadata` chama `notFound()` para slug inválido; canonical usa apenas o slug (sem query params); `BreadcrumbList` de 3 itens no HTML; validar no Rich Results Test
- [x] 12. Contato (`app/fale-conosco/page.tsx`) — metadata estática + `LocalBusiness` JSON-LD usando `COMPANY_ADDRESS`
  - Critério: metadata completa; script JSON-LD com `LocalBusiness` presente (endereço completo disponível via `address.ts`); validar no Rich Results Test
- [x] 13. Mapa (`app/mapa/page.tsx`) — metadata mínima estática (`title`, `description`, `canonical: "/mapa"`)
  - Critério: os três campos presentes no HTML; sem JSON-LD adicional; verificar via `next build` + view-source

## Imagens e performance

- [x] 14. Auditar todas as imagens de conteúdo: `next/image` em uso, `alt` presente e descritivo
  - Critério: nenhuma `<img>` nativa para imagens de conteúdo; imagens decorativas com `alt=""`; imagens semânticas com `alt` não-vazio
- [x] 15. Marcar `priority` na imagem hero de cada template que use `next/image`
  - Critério: prop `priority` presente no `<Image>` hero de cada template com hero visual; sem `priority` em templates sem hero de imagem (`quem-somos`, `servicos`)
- [x] 16. Rodar Lighthouse mobile em cada template — validar LCP < 2.5s, INP < 200ms, CLS < 0.1 (score ≥ 90)
  - Critério: score Lighthouse mobile ≥ 90 ou métricas dentro dos limites para cada template; registrar resultados
- [x] 17. Revisar uso de `"use client"` — manter apenas onde há interatividade real (ex: `framer-motion`)
  - Critério: toda diretiva `"use client"` tem justificativa documentada em comentário; Server Components usados por padrão

## Script de auditoria de duplicatas

- [x] 18. Criar `scripts/audit-metadata.ts` com funções `collectMetadata()` e `checkDuplicates()`
  - Critério: coleta `title` e `description` de todos os templates (incluindo rotas dinâmicas via iteração de `products[]`); emite `process.exit(1)` com mensagem listando rotas duplicadas se houver duplicata; roda sem HTTP
- [ ] 19. Integrar `scripts/audit-metadata.ts` ao script `build` em `package.json`
  - Critério: `"build": "tsx scripts/audit-metadata.ts && next build"`; `"audit:metadata": "tsx scripts/audit-metadata.ts"` disponível separadamente; `tsx` presente nas dependências de desenvolvimento

## Testes de propriedade

- [x] 20. PBT — Property 1: `buildMetadata()` canonical nunca contém query params
  - Critério: teste com fast-check (mínimo 100 iterações) gerando `BuildMetadataInput` arbitrário com `canonicalPath` variado; `alternates.canonical` nunca contém `?`; **Valida: Requisito R1**
- [x] 21. PBT — Property 2: `buildMetadata()` nunca retorna campos de texto vazios ou `undefined`
  - Critério: teste com fast-check (mínimo 100 iterações) com `title` e `description` não-vazios; `title`, `description`, `openGraph.title`, `openGraph.description`, `twitter.title` e `twitter.description` sempre presentes e não-vazios; **Valida: Requisito R1**
- [x] 22. PBT — Property 3: `buildBreadcrumbJsonLd()` preserva ordem e contagem dos itens
  - Critério: teste com fast-check (mínimo 100 iterações) com arrays de `BreadcrumbItem[]` de tamanho variável; JSON-LD resultante tem exatamente N `ListItem`; `position` sequencial a partir de 1; ordem preservada; **Valida: Requisito R2**
- [x] 23. PBT — Property 4: `buildLocalBusinessJsonLd()` retorna `null` para endereço incompleto
  - Critério: teste com fast-check (mínimo 100 iterações) gerando `LocalBusinessJsonLdInput` com `address: null` ou com pelo menos um campo de `LocalBusinessAddress` vazio; retorno sempre `null`; **Valida: Requisito R2**
- [ ] 24. PBT — Property 5: `checkDuplicates()` detecta toda duplicata de `title`
  - Critério: teste com fast-check (mínimo 100 iterações) gerando `AuditEntry[]` com ao menos dois itens com `title` idêntico; função sempre sinaliza erro (não retorna silenciosamente); **Valida: Requisito R1**

## Validação final

- [ ] 25. Rodar `next build` sem erros e conferir metadata renderizada (view-source) em cada template
  - Critério: build conclui sem warnings de metadata; `<title>`, `<meta name="description">`, `<link rel="canonical">` e tags OG/Twitter presentes e corretos em todos os templates
- [ ] 26. Validar JSON-LD no Rich Results Test do Google para cada tipo de página com dados estruturados
  - Critério: `Organization` (layout), `BreadcrumbList` (quem-somos, servicos, produtos/[slug]), `LocalBusiness` (fale-conosco) — todos sem erros no Rich Results Test
- [ ] 27. Confirmar `sitemap.xml` e `robots.txt` acessíveis e corretos em produção
  - Critério: `/sitemap.xml` lista todas as rotas públicas incluindo produtos dinâmicos; `/robots.txt` bloqueia `/api/` e referencia o sitemap; nenhuma rota pública ausente
