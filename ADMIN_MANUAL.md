# Manual de Administração - NSTECH Store

## Índice

1. [Introdução](#introdução)
2. [Acesso ao Painel Administrativo](#acesso-ao-painel-administrativo)
3. [Gerenciamento de Produtos](#gerenciamento-de-produtos)
4. [Importação WhatsApp](#importação-whatsapp)
5. [Gerenciamento de Pedidos](#gerenciamento-de-pedidos)
6. [Relatórios e Analytics](#relatórios-e-analytics)
7. [Configurações](#configurações)
8. [Manutenção](#manutenção)
9. [Solução de Problemas](#solução-de-problemas)

## Introdução

Este manual foi desenvolvido para auxiliar a equipe administrativa da NSTECH no gerenciamento da loja virtual. O sistema foi projetado para ser intuitivo e eficiente, permitindo o gerenciamento completo do catálogo de produtos, pedidos e configurações.

## Acesso ao Painel Administrativo

### Login
1. Acesse: `https://nstech-unai.com.br/admin`
2. Use suas credenciais de administrador
3. O sistema usará autenticação OAuth (Google/Microsoft)

### Dashboard Principal
O dashboard exibe:
- Total de vendas do dia/mês
- Produtos mais vendidos
- Pedidos pendentes
- Alertas de estoque baixo
- Gráficos de performance

## Gerenciamento de Produtos

### Adicionar Novo Produto

1. **Clique em "Produtos" → "Adicionar Novo"**

2. **Preencha as informações básicas:**
   - Nome do produto
   - Categoria
   - Marca
   - Preço
   - Preço original (se houver desconto)
   - Estoque disponível

3. **Upload de imagens:**
   - Arraste ou clique para fazer upload
   - Formatos aceitos: JPG, PNG, WebP
   - Tamanho máximo: 5MB por imagem
   - Recomendado: 800x800px

4. **Descrição detalhada:**
   - Especificações técnicas
   - Características principais
   - Itens inclusos na caixa

5. **SEO (Opcional):**
   - Meta title
   - Meta description
   - Palavras-chave

### Editar Produto

1. **Localize o produto** na lista
2. **Clique em "Editar"**
3. **Faça as alterações necessárias**
4. **Clique em "Salvar"**

### Gerenciar Estoque

#### Atualização Manual
1. Acesse o produto desejado
2. Altere o campo "Quantidade em estoque"
3. Salve as alterações

#### Atualização em Massa
1. **Clique em "Importar/Exportar"**
2. **Baixe a planilha modelo**
3. **Preencha com os novos estoques**
4. **Faça upload da planilha**

### Gerenciar Categorias

#### Adicionar Categoria
1. **Produtos → Categorias → Adicionar**
2. **Nome da categoria**
3. **Slug (URL amigável)**
4. **Descrição**
5. **Imagem de capa (opcional)**

#### Organizar Categorias
- Arraste e solte para reordenar
- Categorias podem ter subcategorias
- Configure visibilidade

## Importação WhatsApp

### Configuração Inicial

1. **Acesse: Ferramentas → Importação WhatsApp**
2. **Configure o token de acesso:**
   ```
   Settings → WhatsApp → Business Settings
   ```

### Importar Catálogo

#### Opção 1: Importação Direta
1. **Clique em "Importar do WhatsApp"**
2. **Aguarde a sincronização**
3. **Revise os produtos importados**
4. **Confirme a importação**

#### Opção 2: Upload Manual JSON
1. **Clique em "Upload Manual"**
2. **Baixe o modelo JSON**
3. **Preencha com seus produtos**
4. **Faça upload do arquivo**

### Sincronização Automática

#### Configurar Sincronização
1. **Acesse: Configurações → Integrações**
2. **Configure intervalo de sincronização:**
   - Diária
   - Semanal
   - Mensal
3. **Ative notificações de alterações**

#### O que é sincronizado:
- Preços
- Estoque
- Descrições
- Imagens (se habilitado)

### Mapeamento de Categorias

Configure como as categorias do WhatsApp serão mapeadas:

```
WhatsApp → Sistema
"iPhones" → "iPhone"
"Samsung Galaxy" → "Samsung"
"Acessórios" → "Acessórios"
```

## Gerenciamento de Pedidos

### Visualizar Pedidos

1. **Acesse: Pedidos → Todos os Pedidos**
2. **Filtros disponíveis:**
   - Por status
   - Por data
   - Por cliente
   - Por valor

### Status dos Pedidos

- **Pendente**: Aguardando pagamento
- **Pago**: Pagamento confirmado
- **Processando**: Em preparação
- **Enviado**: Pedido despachado
- **Entregue**: Pedido entregue
- **Cancelado**: Pedido cancelado

### Processar Pedido

1. **Clique no pedido**
2. **Verifique detalhes:**
   - Produtos
   - Endereço de entrega
   - Forma de pagamento
3. **Atualize o status conforme necessário**
4. **Adicione notas internas**

### Notificações

Configure notificações automáticas:
- Novo pedido
- Mudança de status
- Pagamento confirmado
- Pedido entregue

### Exportar Pedidos

1. **Selecione período desejado**
2. **Escolha formato:**
   - CSV (Excel)
   - PDF
   - XML
3. **Clique em "Exportar"**

## Relatórios e Analytics

### Dashboard de Vendas

#### Visão Geral
- Total de vendas por período
- Ticket médio
- Produtos mais vendidos
- Taxa de conversão

#### Gráficos Interativos
- Vendas por dia/semana/mês
- Vendas por categoria
- Vendas por horário
- Comparação com período anterior

### Relatórios de Produtos

#### Performance por Produto
- Quantidade vendida
- Faturamento gerado
- Avaliações recebidas
- Taxa de devolução

#### Estoque
- Produtos em falta
- Produtos com estoque baixo
- Produtos mais visualizados
- Produtos mais adicionados ao carrinho

### Relatórios de Clientes

#### Comportamento
- Clientes mais valiosos
- Taxa de recompra
- Tempo médio entre compras
- Produtos mais visualizados

#### Geolocalização
- Vendas por região
- Cidades com mais pedidos
- CEPs mais frequentes

## Configurações

### Configurações Gerais

#### Informações da Loja
- Nome da loja
- CNPJ
- Endereço completo
- Telefones
- Email de contato

#### Horário de Funcionamento
- Dias da semana
- Horário de abertura/fechamento
- Feriados

#### Formas de Pagamento
- PIX
- Cartão de crédito
- Boleto bancário
- Transferência

#### Frete
- Regiões atendidas
- Valores por região
- Frete grátis (condições)
- Prazos de entrega

### Configurações de SEO

#### Meta Tags Padrão
- Title padrão
- Description padrão
- Palavras-chave

#### Google Analytics
- Código GA4
- Eventos de e-commerce
- Goals/conversões

#### Google Search Console
- Verificação do site
- Sitemap
- Robots.txt

### Configurações de Email

#### Templates de Email
- Confirmação de pedido
- Mudança de status
- Recuperação de senha
- Newsletter

#### SMTP
- Servidor SMTP
- Porta
- Usuário/senha
- SSL/TLS

## Manutenção

### Backup

#### Automático
- Diário às 03:00
- Retenção de 30 dias
- Armazenamento em nuvem

#### Manual
1. **Ferramentas → Backup**
2. **Selecione o que deseja backup:**
   - Banco de dados
   - Imagens
   - Configurações
3. **Clique em "Gerar Backup"**

### Limpeza de Dados

#### Logs
- Logs de acesso
- Logs de erro
- Logs de email

#### Cache
- Cache de imagens
- Cache de páginas
- Cache de dados

### Atualizações

#### Sistema
- Verifique atualizações mensalmente
- Backup antes de atualizar
- Teste em ambiente de staging

#### Plugins/Extensões
- Mantenha atualizadas
- Remova não utilizadas
- Verifique compatibilidade

## Solução de Problemas

### Problemas Comuns

#### Produtos não aparecem no site
1. **Verifique se está "ativo"**
2. **Confirme estoque > 0**
3. **Verifique categoria ativa**
4. **Limpe cache do navegador**

#### Imagens não carregam
1. **Verifique formato (JPG/PNG)**
2. **Confirme tamanho < 5MB**
3. **Verifique permissões de pasta**
4. **Teste upload manual**

#### Pedidos não confirmam pagamento
1. **Verifique integração de pagamento**
2. **Confirme status no gateway**
3. **Verifique logs de webhook**
4. **Contate suporte do gateway**

#### Importação WhatsApp falha
1. **Verifique token de acesso**
2. **Confirme formato JSON**
3. **Verifique limite de API**
4. **Teste com poucos produtos**

### Suporte Técnico

#### Contato
- **WhatsApp**: (38) 99803-0547
- **Email**: suporte@nstech-unai.com.br
- **Horário**: Seg-Dom, 8h-22h

#### Informações Necessárias
Ao solicitar suporte, forneça:
- URL do site
- Descrição detalhada do problema
- Screenshots (se aplicável)
- Logs de erro (se disponível)
- Passos para reproduzir

#### SLA
- **Problemas críticos**: 4 horas
- **Problemas médios**: 24 horas
- **Problemas baixos**: 72 horas

### Manutenção Preventiva

#### Semanal
- Verificar pedidos pendentes
- Revisar estoque baixo
- Analisar relatórios de vendas

#### Mensal
- Atualizar produtos em promoção
- Revisar configurações de frete
- Verificar integrações
- Backup completo

#### Trimestral
- Revisar SEO
- Atualizar imagens
- Analisar performance
- Planejar campanhas

---

**Versão do Manual**: 1.0.0
**Data de Atualização**: Fevereiro 2026
**Desenvolvido por**: Equipe NSTECH

Para sugestões de melhorias neste manual, entre em contato conosco.