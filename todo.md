# NSTECH Unai - Loja Virtual - TODO

## Fase 1: Estrutura Base e Identidade Visual
- [x] Configurar schema do banco de dados (produtos, categorias, pedidos, clientes)
- [x] Definir paleta de cores e tipografia baseada no Instagram @nstech_unai
- [x] Criar layout base e componentes de navegacao
- [x] Implementar pagina inicial com secao de destaque

## Fase 2: Catalogo de Produtos
- [x] Implementar modelo de dados para produtos (nome, descricao, preco, especificacoes, imagens)
- [x] Criar sistema de categorias (marca, faixa de preco, especificacoes)
- [x] Implementar pagina de listagem de produtos com filtros
- [x] Criar pagina individual de produto com galeria de 3 fotos
- [ ] Implementar upload de imagens para S3
- [ ] Adicionar dados de exemplo de celulares Xiaomi

## Fase 3: Carrinho de Compras
- [x] Implementar logica de carrinho (adicionar, remover, atualizar quantidade)
- [x] Persistir carrinho no localStorage
- [x] Criar pagina de visualizacao do carrinho
- [x] Implementar calculo de total e subtotal
- [x] Adicionar validacoes de quantidade e disponibilidade

## Fase 4: Checkout e Pagamento
- [x] Criar formulario de checkout (nome, email, telefone, endereco, CEP)
- [ ] Integrar API Auren Pay para processar pagamentos PIX
- [x] Implementar opcao de parcelamento via cartao de credito (ate 12x)
- [x] Criar pagina de confirmacao de pedido
- [ ] Implementar tratamento de erros de pagamento

## Fase 5: Notificacoes WhatsApp
- [x] Configurar integracao com API WhatsApp (envio via link)
- [x] Implementar envio de notificacao ao dono quando pedido finalizado
- [x] Incluir detalhes do pedido na mensagem (produtos, cliente, valor total)
- [ ] Testar notificacoes com dados reais

## Fase 6: Painel Administrativo
- [ ] Criar layout do painel administrativo
- [ ] Implementar CRUD de produtos (adicionar, editar, remover)
- [ ] Implementar gerenciamento de categorias
- [ ] Criar visualizacao de pedidos recebidos
- [ ] Implementar sistema de autenticacao para admin

## Fase 7: Testes e Refinamentos
- [x] Criar testes unitarios para routers e hooks
- [ ] Testar fluxo completo de compra
- [ ] Validar responsividade em dispositivos moveis
- [ ] Testar integracao com Auren Pay em ambiente de producao
- [ ] Testar notificacoes WhatsApp
- [ ] Otimizar performance e SEO

## Fase 8: Deploy e Entrega
- [ ] Configurar variaveis de ambiente (API keys, credenciais)
- [ ] Realizar checkpoint final
- [ ] Entregar projeto ao cliente
- [ ] Documentar instrucoes de uso e manutencao


## Bugs Reportados
- [ ] Erro 1: Tabela products nao existe no banco de dados
- [ ] Erro 2: Tabela products nao existe (featured query)
- [ ] Erro 3: Nested anchor tags em Shop.tsx
