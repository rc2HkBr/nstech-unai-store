# NSTECH Store - Documentação Técnica

## Visão Geral

Sistema de e-commerce desenvolvido para a NSTECH Unaí, especializado em venda de celulares e smartphones. O projeto foi reformulado com base no design da Fastshop, implementando um sistema moderno de gerenciamento de produtos com integração ao WhatsApp Business.

## Arquitetura

### Stack Tecnológico

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, tRPC
- **Banco de Dados**: MySQL com Drizzle ORM
- **Estado**: React Query, Context API
- **Estilização**: Tailwind CSS com design system customizado
- **Build**: Vite

### Estrutura de Pastas

```
client/
├── src/
│   ├── components/     # Componentes React
│   ├── pages/         # Páginas da aplicação
│   ├── hooks/         # Custom hooks
│   ├── lib/           # Utilitários e configurações
│   ├── styles/        # Estilos e temas
│   └── utils/         # Funções utilitárias
server/
├── _core/            # Core do servidor
├── routers.ts        # Rotas tRPC
├── db.ts             # Configuração do banco
└── whatsapp.ts       # Integração WhatsApp
drizzle/              # Schema e migrations do banco
shared/               # Tipos e constantes compartilhadas
```

## Design System - Fastshop Theme

### Cores Principais

```css
--fastshop-primary: #ff6900;        /* Laranja principal */
--fastshop-primary-dark: #e55a00;   /* Laranja escuro */
--fastshop-secondary: #003a70;      /* Azul secundário */
--fastshop-white: #ffffff;          /* Branco */
--fastshop-gray-50: #f8f9fa;        /* Cinza claro */
```

### Componentes Principais

- **FastshopHeader**: Header com busca e navegação
- **FastshopProductCard**: Card de produto com imagem, preço e botão de compra
- **FastshopFilterSidebar**: Sidebar de filtros laterais
- **FastshopBreadcrumb**: Navegação breadcrumb
- **FastshopPagination**: Sistema de paginação

## Sistema de Gerenciamento de Produtos

### Importação WhatsApp

O sistema permite importação automatizada de produtos do catálogo WhatsApp Business:

```typescript
// Exemplo de uso
trpc.whatsapp.importCatalog.mutate({
  categories: [
    {
      name: "iPhone",
      slug: "iphone",
      description: "Todos os modelos iPhone"
    }
  ],
  products: [
    {
      name: "iPhone 17 Pro Max 512GB",
      price: 12599.10,
      originalPrice: 13999.00,
      category: "iphone",
      brand: "Apple",
      stock: 5
    }
  ]
});
```

### Sincronização de Dados

- Atualização automática de preços e estoque
- Sincronização periódica configurável
- Validação de dados antes da importação

## SEO Técnico

### Meta Tags

- Title e description otimizados por página
- Open Graph tags para redes sociais
- Schema.org structured data
- Canonical URLs

### Performance

- Lazy loading de componentes
- Otimização de imagens
- Cache de dados com TTL configurável
- Virtual scrolling para listas grandes

### Analytics

- Google Analytics 4
- Facebook Pixel
- Event tracking de e-commerce
- Monitoramento de conversões

## API Endpoints

### Produtos

- `GET /api/products` - Listar produtos
- `GET /api/products/:slug` - Obter produto por slug
- `GET /api/categories` - Listar categorias
- `GET /api/categories/:slug` - Obter categoria por slug

### WhatsApp Integration

- `POST /api/whatsapp/importCatalog` - Importar catálogo
- `GET /api/whatsapp/getWhatsAppProducts` - Obter produtos WhatsApp
- `POST /api/whatsapp/syncProducts` - Sincronizar produtos

### Pedidos

- `POST /api/orders/create` - Criar pedido
- `GET /api/orders/:externalId` - Obter pedido
- `PUT /api/orders/:externalId/status` - Atualizar status

## Banco de Dados

### Schema

```sql
-- Tabela de usuários
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320),
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de categorias
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de produtos
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoryId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  images JSON,
  specifications JSON,
  featured INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categoryId) REFERENCES categories(id)
);

-- Tabela de pedidos
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  externalId VARCHAR(255) UNIQUE NOT NULL,
  customerName VARCHAR(255) NOT NULL,
  customerEmail VARCHAR(320) NOT NULL,
  customerPhone VARCHAR(20) NOT NULL,
  customerAddress TEXT NOT NULL,
  customerCEP VARCHAR(10) NOT NULL,
  totalAmount DECIMAL(10,2) NOT NULL,
  paymentMethod VARCHAR(50) NOT NULL,
  installments INT DEFAULT 1,
  items JSON NOT NULL,
  status ENUM('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Configuração de Desenvolvimento

### Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-repo/nstech-unai-store.git
cd nstech-unai-store

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com suas configurações

# Executar migrações
npm run db:push

# Iniciar servidor de desenvolvimento
npm run dev
```

### Variáveis de Ambiente

```env
DATABASE_URL=mysql://user:password@localhost:3306/nstech_store
NODE_ENV=development
PORT=3000
OWNER_OPEN_ID=seu-openid-aqui
```

## Deploy

### Build de Produção

```bash
npm run build
npm start
```

### Otimizações de Performance

1. **Imagens**: Implementar CDN e lazy loading
2. **Bundle**: Code splitting e tree shaking
3. **Cache**: Implementar cache de página e CDN
4. **Database**: Índices otimizados e queries eficientes

## Segurança

- Autenticação via OAuth
- Validação de dados com Zod
- Proteção contra SQL injection (Drizzle ORM)
- HTTPS obrigatório
- Rate limiting em endpoints sensíveis

## Manutenção

### Backup

- Backup automático diário do banco de dados
- Backup de imagens e assets
- Retenção de 30 dias

### Monitoramento

- Logs de erro centralizados
- Monitoramento de performance
- Alertas de disponibilidade

### Atualizações

- Atualizações de segurança prioritárias
- Testes automatizados antes de deploy
- Rollback automático em caso de falha

## Suporte

### Contato

- WhatsApp: (38) 99803-0547
- Email: suporte@nstech-unai.com.br
- Horário: Segunda a Domingo, 8h às 22h

### SLA

- 99.9% de uptime garantido
- Resposta em até 4 horas para problemas críticos
- Correção em até 24 horas para bugs críticos

## Roadmap

### Fase 1 (Concluída)
- ✅ Design baseado na Fastshop
- ✅ Sistema de importação WhatsApp
- ✅ SEO técnico
- ✅ Analytics integration

### Fase 2 (Em Desenvolvimento)
- 🔄 Sistema de avaliações de clientes
- 🔄 Comparação de produtos
- 🔄 Wishlist/Favoritos
- 🔄 Sistema de cupons de desconto

### Fase 3 (Planejado)
- 📋 Integração com gateways de pagamento
- 📋 Sistema de afiliados
- 📋 App mobile PWA
- 📋 Inteligência artificial para recomendações

---

**Última atualização**: Fevereiro 2026
**Versão**: 2.0.0
**Desenvolvido por**: Equipe NSTECH