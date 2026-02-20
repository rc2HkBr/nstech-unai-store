# Resumo Técnico: NSTECH Unai Store

Este documento fornece uma visão técnica abrangente da aplicação `nstech-unai-store`, detalhando arquitetura, backend, frontend, banco de dados e integrações.

## 1. Visão Geral
A `nstech-unai-store` é uma plataforma de e-commerce moderna focada na venda de smartphones (iPhone, Xiaomi, etc.) e acessórios. A aplicação é construída com uma arquitetura **monorepo** utilizando **TypeScript** em toda a stack, garantindo tipagem forte e integridade de dados entre frontend e backend.

*   **Tipo**: Aplicação Web Fullstack (SPA + API).
*   **Domínio**: E-commerce / Varejo de Eletrônicos.
*   **Status**: Em desenvolvimento ativo (MVP funcional).

## 2. Arquitetura do Sistema

### Stack Tecnológico
*   **Linguagem Principal**: TypeScript.
*   **Frontend**: React, Vite, Tailwind CSS, Shadcn/UI, Wouter (Routing).
*   **Backend**: Node.js, Express, tRPC (Type-safe APIs).
*   **Banco de Dados**: MySQL (via Drizzle ORM).
*   **Gerenciamento de Pacotes**: npm/pnpm.

### Estrutura de Pastas
A estrutura segue o padrão de monorepo simplificado:
*   `client/`: Código fonte do frontend (React).
*   `server/`: Código fonte do backend (Express/tRPC).
*   `shared/`: Tipos e constantes compartilhados (embora o tRPC já faça inferência automática).
*   `drizzle/`: Definições de schema do banco de dados e migrações.

## 3. Backend (API e Serviços)

O backend é construído sobre **Express** mas utiliza **tRPC** como camada principal de API, eliminando a necessidade de documentação REST tradicional (Swagger/OpenAPI) devido à tipagem compartilhada.

### Rotas Principais (tRPC Routers)
O `appRouter` (`server/routers.ts`) combina os seguintes sub-roteadores:

1.  **`products`**: Gerenciamento de catálogo.
    *   `list`: Lista produtos com filtros (categoria, destaque).
    *   `bySlug`: Busca detalhada de produto por URL amigável.
2.  **`categories`**: Navegação.
    *   `list`: Lista todas as categorias.
    *   `bySlug`: Busca categoria específica.
3.  **`orders`**: Processamento de pedidos.
    *   `create`: Criação de novo pedido.
    *   `getByExternalId`: Consulta de status de pedido.
    *   `updateStatus`: Atualização administrativa de status.
4.  **`payment`** (`server/payment.ts`): Integração Financeira.
    *   `generatePix`: Gera código Pix "Copia e Cola" e QR Code. **Segurança**: Toda a lógica e chaves ficam no servidor, retornando apenas o código público para o frontend.
5.  **`upload`** (`server/upload.ts`): Gestão de Mídia.
    *   `uploadProductImage`: Upload de imagens para disco local (`client/public/product-images`).
    *   `deleteProductImage`: Remoção de arquivos.
    *   `listProductImages`: Listagem de galeria.
6.  **`whatsapp`** (`server/whatsapp.ts`): Integração Externa.
    *   `importCatalog`: Importação em massa de produtos via JSON.
    *   `syncProducts`: Sincronização de preço/estoque.

### Autenticação e Segurança
*   **Sessão**: Baseada em cookies (`server/_core/cookies.ts`).
*   **Validação**: **Zod** é usado extensivamente para validar inputs em todos os endpoints tRPC.
*   **Proteção**: `protectedProcedure` garante acesso apenas a usuários autenticados (Admin).

## 4. Frontend (Interface do Usuário)

O frontend é uma SPA (Single Page Application) otimizada para performance e SEO.

### Principais Páginas e Fluxos
1.  **Home (`FastshopHome.tsx`)**:
    *   Layout rico com Banner Hero, Carrossel de Destaque (iPhone 17), Categorias e Grade de Produtos.
    *   Integração direta com `trpc.products.list`.
2.  **Detalhes do Produto (`ProductDetail.tsx`)**:
    *   Exibição de galeria de imagens, especificações técnicas, avaliações (mock) e cálculo de parcelas.
    *   Rota: `/product/:slug`.
3.  **Carrinho (`Cart.tsx`)**:
    *   Gerenciamento de estado local via hook customizado `useCart` (persistência em `localStorage`).
    *   Cálculo de subtotal e total em tempo real.
4.  **Checkout (`Checkout.tsx`)**:
    *   Coleta de dados do cliente.
    *   Integração com `payment.generatePix` para pagamento instantâneo.
5.  **Painel Admin (`AdminDashboard.tsx`)**:
    *   Upload de imagens.
    *   Gestão de produtos (via integração WhatsApp simulada).

### Componentes Chave
*   **`FastshopProductCard`**: Card reutilizável com suporte a navegação e adição rápida ao carrinho.
*   **`FastshopHeader`**: Navegação responsiva e busca.
*   **`IPhone17ProMaxCarousel`**: Componente de marketing específico para lançamentos.

## 5. Banco de Dados

Utiliza **MySQL** com **Drizzle ORM** para definição de schema e queries type-safe.

### Modelos (`drizzle/schema.ts`)
1.  **`users`**: Sistema de auth (OpenID, Role).
2.  **`products`**: Catálogo principal.
    *   Campos: `slug` (único), `price` (decimal), `stock`, `images` (JSON), `specifications` (JSON).
3.  **`categories`**: Organização lógica (`iphone`, `xiaomi`, etc.).
4.  **`orders`**: Registro de vendas.
    *   Armazena `items` como JSON para flexibilidade.
    *   Status: `pending`, `paid`, `shipped`, etc.

### Seed e Inicialização
*   Script `server/seed.ts` popula o banco automaticamente com categorias e 20 produtos iniciais (5 de cada marca principal) se a base estiver vazia ou incompleta.

## 6. Fluxo de Dados e Integração

1.  **Carregamento da Home**:
    *   Frontend chama `trpc.products.list`.
    *   Backend consulta MySQL via Drizzle.
    *   Dados retornam tipados para o React renderizar os Cards.
2.  **Compra (Checkout)**:
    *   Usuário preenche dados -> Frontend chama `trpc.orders.create`.
    *   Pedido salvo com status `pending`.
    *   Frontend chama `trpc.payment.generatePix`.
    *   Backend gera QR Code e retorna.
3.  **Upload de Imagem (Admin)**:
    *   Frontend converte arquivo para Base64.
    *   Envia para `trpc.upload.uploadProductImage`.
    *   Backend salva em `client/public/product-images` e retorna URL pública.

## 7. Decisões Técnicas e Limitações Atuais

*   **Armazenamento Local**: Imagens são salvas no disco local (`client/public`). Em produção (escalável), isso deve ser migrado para S3/Blob Storage.
*   **Pagamento Simulado**: O endpoint de Pix gera códigos válidos estruturalmente, mas não está conectado a um PSP real (Aurenpay/MercadoPago) para processamento financeiro nesta versão.
*   **Busca**: A busca de produtos é feita via filtro em memória no frontend ou query simples no backend (`LIKE %...%`). Não há Full-text Search avançado (Elasticsearch/Algolia).

Este resumo reflete o estado exato da aplicação em **20/02/2026**.
