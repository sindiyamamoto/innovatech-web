# Requirements — SEO Técnico do Site Institucional

## Contexto

Site institucional em Next.js 16 (App Router) [CONSULTE SEMPRE O AGENTS.md], com templates reutilizados: Home, Sobre, Serviços, Contato, Produtos e Mapa. Objetivo: garantir cobertura completa de SEO técnico por template, de forma rastreável e auditável, sem depender de implementação manual página por página.

## Requisitos

### R1 — Metadata por template
**User story:** Como responsável pelo site, quero que cada template exporte metadata única e correta, para que cada página seja indexada com título e descrição relevantes.

- QUANDO uma página é renderizada, O SISTEMA DEVE expor `title`, `description`, `canonical`, `openGraph` e `twitter` via `generateMetadata` ou `metadata`.
- SE a página depende de dados dinâmicos (ex: serviço vindo de CMS), ENTÃO O SISTEMA DEVE usar `generateMetadata` e falhar de forma visível (não silenciosa) se o dado necessário não existir.
- O SISTEMA DEVE garantir que nenhuma das seguintes páginas publicadas compartilhe `title` ou `description` idênticos entre si: Home, Sobre, Serviços (lista), Serviços (`[slug]`), Contato, Produtos (lista), Produtos (`[slug]`), Mapa. A verificação DEVE ocorrer em build time via script de auditoria ou lint customizado que compare os valores de metadata renderizados e sinalize duplicatas como erro de build.
- O SISTEMA DEVE aplicar metadata mínima (`title`, `description`, `canonical`) ao template Mapa, mesmo sendo uma página de conteúdo simples sem dados dinâmicos.
- QUANDO uma URL de produto ou serviço contém parâmetros de consulta (ex: filtros, paginação), O SISTEMA DEVE definir o campo `canonical` apontando para a URL canônica sem esses parâmetros.

### R2 — Dados estruturados
**User story:** Como responsável pelo site, quero JSON-LD correto por tipo de página, para elegibilidade a rich results no Google.

- O SISTEMA DEVE incluir schema `Organization` no layout raiz.
- QUANDO uma página tem hierarquia de navegação, O SISTEMA DEVE incluir `BreadcrumbList`.
- ANTES de implementar o schema `LocalBusiness` na página de contato, O SISTEMA DEVE verificar se um endereço físico completo (logradouro, cidade, estado, CEP) está disponível nos dados da aplicação. SE o endereço físico estiver disponível, ENTÃO O SISTEMA DEVE incluir o schema `LocalBusiness`. SE o endereço físico não estiver disponível, O SISTEMA DEVE omitir o schema `LocalBusiness` e registrar um aviso de auditoria.

### R3 — Sitemap e Robots
**User story:** Como responsável pelo site, quero que o crawling do Google seja guiado corretamente, para evitar páginas órfãs ou bloqueio indevido.

- O SISTEMA DEVE gerar `app/sitemap.ts` cobrindo 100% das rotas públicas, incluindo Home, Sobre, Serviços (lista), Contato, Produtos (lista) e Mapa.
- O SISTEMA DEVE gerar `app/robots.ts` referenciando o sitemap e bloqueando apenas rotas administrativas.
- QUANDO uma rota dinâmica (ex: `[slug]`) tem novos registros disponíveis, O SISTEMA DEVE incluir as URLs correspondentes no sitemap automaticamente, sem intervenção manual.
- QUANDO uma rota estática nova é criada (ex: novo arquivo `page.tsx` em rota fixa), O SISTEMA DEVE ter a entrada correspondente adicionada manualmente ao `app/sitemap.ts` como parte obrigatória do processo de criação da rota.

### R4 — Imagens e acessibilidade
**User story:** Como responsável pelo site, quero imagens otimizadas e acessíveis, para performance e indexação de imagem.

- O SISTEMA DEVE usar `next/image` em toda imagem de conteúdo.
- QUANDO uma imagem é de conteúdo (produto, pessoa, diagrama, ilustração com significado semântico), O SISTEMA DEVE exigir atributo `alt` presente e descritivo, não vazio.
- QUANDO uma imagem é puramente decorativa (separadores visuais, fundos sem informação semântica), O SISTEMA DEVE aceitar `alt=""` como valor válido, conforme WCAG 2.1.
- A imagem hero de cada template DEVE usar `priority`.

### R5 — Performance (Core Web Vitals)
**User story:** Como responsável pelo site, quero que cada template atinja metas de Core Web Vitals, pois isso impacta ranqueamento.

- CADA template DEVE atingir LCP < 2.5s, INP < 200ms e CLS < 0.1, medidos da seguinte forma: (a) em ambiente de produção ou staging com dados reais, usando dispositivo mobile como padrão de medição conforme critério do Google, no percentil p75 quando medido via CrUX; (b) ou score ≥ 90 no Lighthouse mobile quando os dados de CrUX não estiverem disponíveis para a URL.
- O SISTEMA DEVE priorizar Server Components; `"use client"` só é aceitável com justificativa de interatividade.

### R6 — Auditoria e rastreabilidade
**User story:** Como responsável pelo site, quero uma checklist rastreável por template, para saber exatamente o que falta.

- Cada template DEVE ter uma task correspondente em `tasks.md` com status claro (pendente/em progresso/concluído), cobrindo todos os templates: Home, Sobre, Serviços (lista), Serviços (`[slug]`), Contato, Produtos (lista), Produtos (`[slug]`) e Mapa.
- Nenhuma task DEVE ser marcada concluída sem validação: build local (`next build`) + checagem de metadata renderizada (view-source ou DevTools).
- QUANDO a task envolve implementação de dados estruturados (JSON-LD), a validação DEVE incluir obrigatoriamente a verificação do JSON-LD no Rich Results Test do Google ou ferramenta equivalente antes de marcar a task como concluída.
