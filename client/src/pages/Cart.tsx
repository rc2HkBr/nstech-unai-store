import { Link } from "wouter";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Trash2, ChevronLeft, ShoppingCart, Plus, Minus, Star, Truck, Shield, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total, isLoaded } = useCart();

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Carregando carrinho...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-6">
        <div className="container">
          <Link href="/shop" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-4">
            <ChevronLeft className="w-5 h-5" />
            Continuar comprando
          </Link>
          <h1 className="text-4xl font-bold text-foreground">Carrinho de Compras</h1>
          <p className="text-muted-foreground mt-2">
            {cart.length === 0 
              ? "Seu carrinho está vazio" 
              : `${cart.length} produto${cart.length > 1 ? 's' : ''} no carrinho`}
          </p>
        </div>
      </div>

      <div className="container py-12">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingCart className="w-20 h-20 text-muted-foreground mx-auto mb-6 opacity-50" />
            <h2 className="text-3xl font-bold text-foreground mb-4">Carrinho vazio</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Você ainda não adicionou nenhum produto ao carrinho. Explore nosso catálogo e encontre os melhores smartphones!
            </p>
            <Link href="/shop">
              <Button className="btn-primary text-lg px-8 py-3">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Explorar Catálogo
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Itens do Carrinho */}
            <div className="lg:col-span-2">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Produtos no Carrinho
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {cart.map((item, index) => (
                      <div key={item.id} className="p-6">
                        <div className="flex gap-6">
                          {/* Imagem */}
                          <div className="flex-shrink-0 w-24 h-24 bg-muted rounded-lg overflow-hidden border border-border">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <ShoppingCart className="w-8 h-8 text-muted-foreground" />
                              </div>
                            )}
                          </div>

                          {/* Informações */}
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-semibold text-foreground text-lg">{item.name}</h3>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-600 hover:text-red-700 transition-colors p-1"
                                title="Remover do carrinho"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                            
                            <div className="flex items-center gap-2 mb-3">
                              <Badge variant="outline" className="bg-green-100 text-green-800">
                                ✓ Em Estoque
                              </Badge>
                              <Badge variant="outline" className="bg-blue-100 text-blue-800">
                                Original
                              </Badge>
                            </div>

                            <p className="text-2xl font-bold text-accent mb-4">
                              R$ {item.price.toFixed(2)}
                            </p>

                            {/* Quantidade */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-muted-foreground">Quantidade:</span>
                                <div className="flex items-center border border-border rounded-lg bg-background">
                                  <button
                                    onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                    className="px-3 py-2 hover:bg-muted transition-colors text-foreground disabled:opacity-50"
                                    disabled={item.quantity <= 1}
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="px-4 py-2 font-semibold text-foreground min-w-[60px] text-center border-x border-border">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="px-3 py-2 hover:bg-muted transition-colors text-foreground"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                              
                              <div className="text-right">
                                <p className="text-sm text-muted-foreground">Subtotal</p>
                                <p className="text-lg font-bold text-foreground">
                                  R$ {(item.price * item.quantity).toFixed(2)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Benefícios */}
              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3">
                      <Truck className="w-6 h-6 text-accent" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">Entrega Expressa</p>
                        <p className="text-xs text-muted-foreground">Em até 24h em Unaí</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Shield className="w-6 h-6 text-accent" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">Produtos Originais</p>
                        <p className="text-xs text-muted-foreground">Garantia do fabricante</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-6 h-6 text-accent" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">Parcelamento</p>
                        <p className="text-xs text-muted-foreground">Até 12x sem juros</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Resumo do Pedido */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 space-y-6">
                {/* Resumo */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5" />
                      Resumo do Pedido
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {cart.map(item => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <div className="flex-1">
                            <p className="font-semibold text-foreground">{item.name}</p>
                            <p className="text-muted-foreground">Quantidade: {item.quantity}</p>
                          </div>
                          <p className="font-semibold text-foreground">
                            R$ {(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="text-foreground font-semibold">R$ {total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Frete</span>
                        <Badge variant="outline" className="bg-green-100 text-green-800">
                          <Truck className="w-3 h-3 mr-1" />
                          Grátis
                        </Badge>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="font-bold text-foreground text-lg">Total</span>
                      <span className="text-2xl font-bold text-accent">R$ {total.toFixed(2)}</span>
                    </div>

                    <div className="bg-accent/10 rounded-lg p-3 border border-accent/20 text-sm">
                      <p className="font-semibold text-foreground mb-1">Parcelamento disponível</p>
                      <p className="text-muted-foreground">
                        Pague em até 12x no cartão de crédito ou à vista com PIX
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Ações */}
                <div className="space-y-3">
                  <Link href="/checkout">
                    <Button className="w-full btn-primary text-lg py-6">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Finalizar Compra
                    </Button>
                  </Link>
                  
                  <Link href="/shop">
                    <Button variant="outline" className="w-full">
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Continuar Comprando
                    </Button>
                  </Link>
                </div>

                {/* Informações de Segurança */}
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="font-semibold text-foreground text-sm">Compra Segura</p>
                          <p className="text-xs text-muted-foreground">Seus dados estão protegidos</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Truck className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-semibold text-foreground text-sm">Entrega Rápida</p>
                          <p className="text-xs text-muted-foreground">Em até 24h em Unaí</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Star className="w-5 h-5 text-yellow-600" />
                        <div>
                          <p className="font-semibold text-foreground text-sm">Produtos Originais</p>
                          <p className="text-xs text-muted-foreground">Garantia do fabricante</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}