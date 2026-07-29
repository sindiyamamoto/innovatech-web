# Design — SEO Técnico do Site Institucional

## Visão Geral

O design organiza a implementação de SEO técnico em três camadas:

1. **Helpers compartilhados** (`src/lib/seo/`) — funções puras que constroem metadata e JSON-LD, reutilizadas por qualquer template.
2. **Templates de página** — cada `page.tsx` importa os helpers e exporta `metadata` ou `generateMetadata`.
3. **Infraestrutura de build** — `sitemap.ts`, `robots.ts` e um script de auditoria de duplicatas.

---

## Árvore de Arquivos Anotada

```
src/
├── app/
│   ├── layout.tsx                      # metadataBase + title.template + JSON-LD Organization (script estático)
│   ├── sitemap.ts                      # cobre Home, Quem Somos, Serviços, Fale Conosco, Produtos (lista), Mapa
│   │                                   # + entradas dinâmicas para cada produto via products[]
│   ├── robots.ts                       # Disallow: /api/, referência ao sitemap
│   │
│   ├── page.tsx                        # Home — metadata estática; hero com priority
│   ├── quem-somos/
│   │   └── page.tsx                    # Quem Somos — metadata estática + BreadcrumbList JSON-LD
│   ├── servicos/
│   │   └── page.tsx                    # Serviços (lista) — metadata estática + BreadcrumbList JSON-LD
│   ├── fale-conosco/
│   │   └── page.tsx                    # Contato — metadata estática + LocalBusiness JSON-LD (condicional)
│   │                                   # Endereço já disponível em mapa/page.tsx → LocalBusiness incluído
│   ├── produtos/
│   │   ├── page.tsx                    # Produtos (lista) — metadata estática; canonical sem query params
│   │   └── [slug]/
│   │       └── page.tsx                # Produto detalhe — generateMetadata dinâmica; notFound() se slug inválido
│   │                                   # + BreadcrumbList JSON-LD (Home > Produtos > [nome])
│   └── mapa/
│       └── page.tsx                    # Mapa — metadata mínima estática (title, description, canonical)
│                                       # Sem JSON-LD adicional (página de conteúdo simples)
│
└── lib/
    └── seo/
        ├── metadata.ts                 # buildMetadata(): monta title, description, canonical, openGraph, twitter
        └── jsonld.ts                   # buildOrganizationJsonLd(), buildBreadcrumbJsonLd(),
                                        # buildLocalBusinessJsonLd() com verificação de endereço

scripts/
└── audit-metadata.ts                   # Script de auditoria: detecta title/description duplicados entre templates
                                        # Executado em build time; retorna exit code 1 se encontrar duplicatas
```

---

## Contratos de Interface — Helpers

### `src/lib/seo/metadata.ts`

```typescript
import type { Metadata } from "next";

export interface BuildMetadataInput {
  title: string;
  description: string;
  /** URL canônica absoluta, sem query params. Ex: "https://innovatechtelecom.com/produtos" */
  canonicalPath: string;
  /** Caminho relativo da imagem OG. Padrão: "/og-default.png" */
  ogImagePath?: string;
  /** Título alternativo para OG/Twitter; usa `title` se omitido */
  ogTitle?: string;
}

/**
 * Constrói o objeto Metadata completo do Next.js para um template.
 * Lida com canonical sem query params — sempre recebe `canonicalPath` já limpo.
 * metadataBase é definido em layout.tsx; esta função produz caminhos relativos.
 */
export function buildMetadata(input: BuildMetadataInput): Metadata;
```

### `src/lib/seo/jsonld.ts`

```typescript
/** Schema Organization — embutido no layout raiz */
export interface OrganizationJsonLdInput {
  name: string;
  url: string;
  logo: string;
  sameAs?: string[];       // Perfis sociais, se houver
}

export function buildOrganizationJsonLd(input: OrganizationJsonLdInput): object;

// ---

/** Schema BreadcrumbList — usado em Quem Somos, Serviços, Produtos (lista e [slug]) */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Recebe a lista de itens em ordem (ex: [{name: "Home", url: "/"}, {name: "Produtos", url: "/produtos"}])
 * e devolve o objeto BreadcrumbList conforme schema.org.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): object;

// ---

/** Schema LocalBusiness — usado em fale-conosco/page.tsx */
export interface LocalBusinessAddress {
  streetAddress: string;   // Ex: "Rua Paula Bueno, 1140, Sala 21"
  addressLocality: string; // Ex: "Campinas"
  addressRegion: string;   // Ex: "SP"
  postalCode: string;      // Ex: "13076-061"
  addressCountry: string;  // Ex: "BR"
}

export interface LocalBusinessJsonLdInput {
  name: string;
  url: string;
  telephone: string;
  address: LocalBusinessAddress | null;
}

/**
 * ANTES de emitir o schema, verifica se todos os campos de `address` estão preenchidos.
 * SE address === null ou algum campo estiver vazio → retorna null e emite console.warn().
 * SE address estiver completo → retorna o objeto LocalBusiness schema.org.
 *
 * Nota: O endereço físico (Rua Paula Bueno, 1140 — Taquaral, Campinas/SP, CEP 13076-061)
 * já está disponível em mapa/page.tsx, portanto LocalBusiness DEVE ser incluído.
 */
export function buildLocalBusinessJsonLd(
  input: LocalBusinessJsonLdInput
): object | null;
```

---

## Decisões de Design por Template

### `layout.tsx`
- Define `metadataBase` como `new URL("https://innovatechtelecom.com")` (ou variável de ambiente `NEXT_PUBLIC_SITE_URL`).
- Define `title.template: "%s | Innovatech Telecom"` para que cada página forneça apenas o prefixo.
- Injeta `<script type="application/ld+json">` com `Organization` JSON-LD como string estática (não usa `generateMetadata` — é global).

### `page.tsx` (Home)
- Exporta `metadata` estático via `buildMetadata()`.
- `canonicalPath: "/"`.
- Hero (`/homepage_banner.png`) já tem `priority` — manter.
- Página usa `"use client"` por causa do `framer-motion`. R5 exige justificativa de interatividade: as animações `motion.*` são a justificativa válida.

### `quem-somos/page.tsx`
- `metadata` estático via `buildMetadata()`.
- `canonicalPath: "/quem-somos"`.
- Adicionar `BreadcrumbList`: Home → Quem Somos.
- Hero implícito é o primeiro `<section>` com `bg-muted`. Não há `<Image>` com `priority` nessa seção — as imagens do grid (`quem-somos1.png` etc.) não são hero. Nenhum `priority` necessário aqui.

### `servicos/page.tsx`
- `metadata` estático via `buildMetadata()`.
- `canonicalPath: "/servicos"`.
- Adicionar `BreadcrumbList`: Home → Serviços.
- Sem `<Image>` hero nesta página — `PageBanner` usa CSS puro. Nenhum `priority` necessário.

### `fale-conosco/page.tsx`
- `metadata` estático via `buildMetadata()`.
- `canonicalPath: "/fale-conosco"`.
- Adicionar `LocalBusiness` JSON-LD via `buildLocalBusinessJsonLd()`.
- O endereço completo consta em `mapa/page.tsx` → disponível para reutilização numa constante em `src/lib/seo/address.ts` ou diretamente no helper.
- Verificação de endereço ocorre dentro de `buildLocalBusinessJsonLd()`: se `address` for `null`, retorna `null` e não injeta o script.

### `produtos/page.tsx` (lista)
- `metadata` estático via `buildMetadata()`.
- `canonicalPath: "/produtos"` — sem query params, independentemente de filtros futuros.
- `buildMetadata` sempre recebe o canonical já limpo; a lógica de "remover query params" é responsabilidade do template (não do helper), pois o template conhece sua própria URL base.
- Sem JSON-LD adicional nesta página de lista.

### `produtos/[slug]/page.tsx` (detalhe)
- Usar `generateMetadata` com `params: Promise<{ slug: string }>`.
- Busca o produto via `findProductBySlug(slug)`.
- SE produto não encontrado → chamar `notFound()` dentro de `generateMetadata` (falha visível, não silenciosa).
- `canonicalPath: "/produtos/" + slug`.
- Adicionar `BreadcrumbList`: Home → Produtos → [product.name].
- `title` usa `product.name`; `description` usa `product.shortDescription`.

### `mapa/page.tsx`
- `metadata` estático mínimo via `buildMetadata()`.
- `canonicalPath: "/mapa"`.
- Sem JSON-LD adicional (página de conteúdo simples — iframe do Google Maps + bloco de endereço).
- Nota: O endereço físico disponível nesta página confirma a viabilidade do `LocalBusiness` em `fale-conosco`.

---

## Sitemap (`app/sitemap.ts`)

Rotas estáticas (adição manual obrigatória ao criar novas páginas):
```
/             (Home)
/quem-somos
/servicos
/fale-conosco
/produtos
/mapa
```

Rotas dinâmicas (geração automática a partir de `products[]`):
```
/produtos/urede-lte-4g-agro
/produtos/agronet-lte-lte-m
/produtos/agronet-lte-iot
/produtos/agronet-5g
```

`lastModified` usa `new Date()` para todas as entradas estáticas e dinâmicas.

---

## Robots (`app/robots.ts`)

```
User-Agent: *
Allow: /
Disallow: /api/
Sitemap: https://innovatechtelecom.com/sitemap.xml
```

---

## Script de Auditoria de Duplicatas (`scripts/audit-metadata.ts`)

**Objetivo:** Garantir que nenhuma das páginas publicadas compartilhe `title` ou `description` idênticos (R1).

**Estratégia:**
- O script importa os valores de metadata diretamente dos helpers/constantes de cada template (sem fazer HTTP).
- Para rotas dinâmicas (`produtos/[slug]`), itera sobre `products[]` e chama `buildMetadata()` para cada produto.
- Compara todos os `title` e `description` coletados em busca de duplicatas exatas.
- Emite `process.exit(1)` com mensagem descritiva se duplicatas forem encontradas.

**Integração com build:**

```json
// package.json
"scripts": {
  "build": "tsx scripts/audit-metadata.ts && next build",
  "audit:metadata": "tsx scripts/audit-metadata.ts"
}
```

**Dependência de desenvolvimento necessária:** `tsx` (já comum em projetos Next.js 16 com TypeScript).

**Assinatura interna:**

```typescript
interface AuditEntry {
  route: string;
  title: string;
  description: string;
}

function collectMetadata(): AuditEntry[];
function checkDuplicates(entries: AuditEntry[]): void;  // lança erro ou exit(1) se houver duplicata
```

---

## Fluxo de Canonical com Query Params

Quando uma URL contém query params (ex: `/produtos?categoria=4g`), o `canonical` deve apontar para `/produtos`.

**Responsabilidade:** O template conhece sua URL canônica base. Ao chamar `buildMetadata()`, passa `canonicalPath` sem os query params. O helper não precisa manipular a URL — recebe o valor já limpo.

Exemplo em `produtos/page.tsx`:
```typescript
export const metadata = buildMetadata({
  title: "Produtos",
  description: "...",
  canonicalPath: "/produtos",  // sempre fixo, ignora qualquer ?param
});
```

Para `generateMetadata` em `produtos/[slug]/page.tsx`, o canonical é construído com base apenas no slug, nunca na URL completa da requisição.

---

## Propriedades de Corretude

*Uma propriedade é uma característica ou comportamento que deve se manter verdadeiro em todas as execuções válidas do sistema — formalmente, uma declaração sobre o que o sistema deve fazer. As propriedades servem como ponte entre especificações legíveis por humanos e garantias de corretude verificáveis por máquina.*

> **Avaliação de aplicabilidade de PBT:** Este projeto envolve principalmente renderização de UI (templates Next.js), dados estruturados (JSON-LD) e metadata estática. A maioria dos requisitos são de configuração, UI e integração com infraestrutura (crawlers, schema.org). Contudo, os **helpers `buildMetadata` e `buildJsonLd` são funções puras** com comportamento que varia com o input — portanto PBT é aplicável para essa camada.

### Propriedade 1: Canonical nunca contém query params

*Para qualquer* `BuildMetadataInput` com `canonicalPath` válido, o campo `alternates.canonical` gerado por `buildMetadata()` nunca deve conter `?` ou parâmetros de consulta.

**Valida: R1 (canonical sem query params)**

### Propriedade 2: Metadata não contém campos vazios

*Para qualquer* `BuildMetadataInput` com `title` e `description` não-vazios, o objeto `Metadata` retornado por `buildMetadata()` nunca deve ter `title`, `description`, `openGraph.title`, `openGraph.description`, `twitter.title` ou `twitter.description` como string vazia ou `undefined`.

**Valida: R1 (exposição de todos os campos obrigatórios)**

### Propriedade 3: BreadcrumbList preserva ordem e contagem

*Para qualquer* lista de `BreadcrumbItem[]` com N itens, o JSON-LD gerado por `buildBreadcrumbJsonLd()` deve conter exatamente N `ListItem` com `position` sequencial começando em 1, na mesma ordem da entrada.

**Valida: R2 (BreadcrumbList)**

### Propriedade 4: LocalBusiness retorna null quando endereço está incompleto

*Para qualquer* `LocalBusinessJsonLdInput` onde `address` é `null` ou onde qualquer campo de `LocalBusinessAddress` é string vazia, `buildLocalBusinessJsonLd()` deve retornar `null`.

**Valida: R2 (verificação condicional de LocalBusiness)**

### Propriedade 5: Auditoria detecta toda duplicata de title

*Para qualquer* conjunto de `AuditEntry[]` onde dois ou mais itens compartilham o mesmo `title`, a função `checkDuplicates()` deve sinalizar erro (não retornar silenciosamente).

**Valida: R1 (garantia de unicidade de title/description)**

---

## Tratamento de Erros

| Situação | Comportamento esperado |
|---|---|
| `generateMetadata` com slug inválido | Chama `notFound()` — retorna 404, não metadata parcial |
| `buildLocalBusinessJsonLd` sem endereço | Retorna `null` + `console.warn` em build; página renderiza sem o script JSON-LD |
| `audit-metadata.ts` detecta duplicata | `process.exit(1)` com mensagem listando as rotas duplicadas; build interrompido |
| Produto sem `shortDescription` | TypeScript garante campo obrigatório em `Product` — erro em compile time |

---

## Estratégia de Testes

### Testes unitários (exemplos e casos de borda)

- `buildMetadata()`: title com template correto, canonical sem query params, campos OG presentes.
- `buildBreadcrumbJsonLd()`: lista vazia, lista com 1 item, lista com N itens — verificar `position` e `item.@id`.
- `buildLocalBusinessJsonLd()`: endereço completo → schema válido; `address: null` → retorna `null`; campo parcialmente vazio → retorna `null`.

### Testes de propriedade (PBT)

Biblioteca recomendada: **fast-check** (compatível com TypeScript, sem dependências adicionais além das já existentes).

Cada teste de propriedade deve rodar com mínimo de 100 iterações.

- **Feature: seo-institucional, Property 1:** `buildMetadata` canonical nunca contém `?`
- **Feature: seo-institucional, Property 2:** `buildMetadata` sem campos vazios
- **Feature: seo-institucional, Property 3:** `buildBreadcrumbJsonLd` preserva ordem e contagem
- **Feature: seo-institucional, Property 4:** `buildLocalBusinessJsonLd` retorna `null` para endereço incompleto
- **Feature: seo-institucional, Property 5:** `checkDuplicates` detecta toda duplicata de title

### Validação manual (por template — obrigatória antes de fechar task)

1. `next build` local sem erros.
2. `view-source` ou DevTools: verificar `<title>`, `<meta name="description">`, `<link rel="canonical">`, tags OG e Twitter.
3. Para templates com JSON-LD (`layout.tsx`, `quem-somos`, `servicos`, `fale-conosco`, `produtos/[slug]`): validar no [Rich Results Test](https://search.google.com/test/rich-results) ou ferramenta equivalente.
4. Lighthouse mobile ≥ 90 para cada template (LCP < 2.5s, INP < 200ms, CLS < 0.1).
