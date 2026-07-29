---
inclusion: fileMatch
fileMatchPattern: "app/**/*.tsx"
---

# Padrões de SEO — Site Institucional (Next.js 16 / App Router)

Estas regras se aplicam sempre que uma página, layout ou template estiver sendo criado ou editado dentro de `app/`.

## 1. Metadata obrigatória

Todo `page.tsx` e `layout.tsx` deve exportar metadata. Prefira `generateMetadata` sempre que o conteúdo depender de dados dinâmicos (ex: params de rota); use o objeto estático `metadata` apenas em páginas 100% fixas.

Campos obrigatórios em toda página:
- `title` (máx. ~60 caracteres, sem repetir o nome da empresa em todas as páginas — usar template no layout raiz)
- `description` (120–160 caracteres, única por página, nunca copiada de outra)
- `alternates.canonical`
- `openGraph` (title, description, url, siteName, images, type)
- `twitter` (card: "summary_large_image", title, description, images)

No `layout.tsx` raiz, definir `title.template` (ex: `%s | Innovatech Telecom`) e `title.default`, além de `metadataBase` com a URL de produção.

Usar o export `viewport` separado para `themeColor` e configuração de viewport — nunca dentro do objeto `metadata` (deprecado).

## 2. Dados estruturados (JSON-LD)

- Layout raiz: schema `Organization` (name, url, logo, sameAs com redes sociais)
- Toda página interna com hierarquia de navegação: `BreadcrumbList`
- Página de contato: `LocalBusiness` se houver endereço físico único
- Página de blog/artigo (se existir): `Article` com `datePublished`, `author`
- Renderizar via `<script type="application/ld+json">` dentro de um componente server-side dedicado, nunca inline solto na página

## 3. Imagens

- Sempre `next/image`, nunca `<img>` puro
- `alt` descritivo e específico ao conteúdo — nunca vazio, nunca genérico tipo "imagem" ou o nome do arquivo
- `priority` apenas na imagem acima da dobra (hero); demais ficam lazy por padrão
- Formatos: deixar o Next servir AVIF/WebP automaticamente, não forçar JPG/PNG na tag

## 4. Estrutura semântica

- Um único `<h1>` por página, sem pular níveis (h1 → h2 → h3, nunca h1 → h3)
- Landmarks semânticos: `<nav>`, `<main>`, `<footer>` — não `<div>` genérico para essas áreas
- Links internos com texto âncora descritivo (nunca "clique aqui")

## 5. Sitemap e Robots

- `app/sitemap.ts` deve incluir toda rota pública, com `lastModified` real (não hardcoded)
- `app/robots.ts` deve apontar para o sitemap e bloquear apenas rotas administrativas/privadas — nunca bloquear páginas de conteúdo por engano
- Toda rota nova criada em `app/` exige atualização correspondente no sitemap — se não for automática via geração dinâmica, sinalizar isso como pendência

## 6. Performance como fator de SEO

- Priorizar Server Components; só usar `"use client"` quando houver interatividade real
- Evitar bloquear o LCP com fontes não otimizadas — usar `next/font`
- Meta interna: LCP < 2.5s, INP < 200ms, CLS < 0.1

## 7. Internacionalização (se aplicável)

- Se o site tiver múltiplos idiomas, usar `alternates.languages` no metadata com hreflang correto para cada rota equivalente