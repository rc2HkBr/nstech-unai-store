import { useState } from "react";
import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Smartphone, ChevronLeft, ShoppingCart, Minus, Plus, Star, Truck, Shield, CreditCard, Zap, MapPin, Phone, Mail, Calendar } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:slug");
  const slug = params?.slug as string;
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>('description');
  const { data: product, isLoading } = trpc.products.bySlug.useQuery(slug);
  const { addToCart } = useCart();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Smartphone className="w-16 h-16 text-muted-foreground mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Smartphone className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Produto não encontrado</h1>
          <Link href="/shop" className="text-accent hover:text-accent/80 font-semibold">
            Voltar para a loja
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      image: product.images?.[0] || "",
      quantity,
    });
    setQuantity(1);
  };

  const images = product.images || [];
  const displayImages = images.length > 0 ? images : [null];

  // Mock specifications if not available
  const specifications = product.specifications || {
    "Tela": "6.1 polegadas OLED",
    "Processador": "A17 Pro",
    "Memória RAM": "8GB",
    "Armazenamento": "256GB",
    "Câmera Principal": "48MP",
    "Bateria": "3274mAh",
    "Sistema Operacional": "iOS 17"
  };

  // Mock reviews
  const reviews = [
    { id: 1, name: "João Silva", rating: 5, comment: "Excelente produto! Muito rápido e câmera incrível." },
    { id: 2, name: "Maria Santos", rating: 4, comment: "Ótimo custo-benefício, entrega rápida." },
    { id: 3, name: "Pedro Oliveira", rating: 5, comment: "Produto original, recomendo!" }
  ];

  const averageRating = 4.7;
  const totalReviews = 156;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-4">
        <div className="container">
          <Link href="/shop" className="flex items-center gap-2 text-accent hover:text-accent/80">
            <ChevronLeft className="w-5 h-5" />
            Voltar para loja
          </Link>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galeria de Imagens */}
          <div className="space-y-4">
            <div className="bg-muted rounded-lg overflow-hidden h-96 flex items-center justify-center border border-border">
              {displayImages[selectedImageIndex] ? (
                <img 
                  src={displayImages[selectedImageIndex]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Smartphone className="w-40 h-40 text-muted-foreground" />
              )}
            </div>
            
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`h-24 rounded-lg overflow-hidden border-2 transition-all duration-200 hover:scale-105 ${
                      selectedImageIndex === index
                        ? "border-accent ring-2 ring-accent/20"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} - ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Informações do Produto */}
          <div className="space-y-6">
            {/* Header Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="bg-green-100 text-green-800">
                  Em Estoque
                </Badge>
                <Badge variant="outline" className="bg-blue-100 text-blue-800">
                  Original
                </Badge>
              </div>
              
              <h1 className="text-4xl font-bold text-foreground mb-3">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-5 h-5 ${
                        star <= Math.floor(averageRating) 
                          ? "fill-yellow-400 text-yellow-400" 
                          : "text-gray-300"
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {averageRating} ({totalReviews} avaliações)
                </span>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description || "Smartphone de última geração com tecnologia avançada, câmera profissional e performance excepcional."}
              </p>
            </div>

            {/* Price Section */}
            <div className="bg-gradient-to-r from-accent/5 to-accent/10 rounded-lg p-6 border border-accent/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Preço à vista</p>
                  <p className="text-4xl font-bold text-accent">
                    R$ {parseFloat(product.price).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Parcelamos em até 12x no cartão de crédito
                  </p>
                </div>
                
                <div className="text-right">
                  <Badge variant="outline" className="bg-green-100 text-green-800 mb-2">
                    ✓ Em estoque ({product.stock} unidades)
                  </Badge>
                  <p className="text-sm text-muted-foreground">Entrega em até 24h</p>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            {product.stock > 0 && (
              <div className="bg-card rounded-lg p-6 border border-border space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground font-semibold">Quantidade:</span>
                  <div className="flex items-center border border-border rounded-lg bg-background">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Minus className="w-5 h-5 text-foreground" />
                    </button>
                    <span className="px-6 py-3 font-semibold text-foreground min-w-[80px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Plus className="w-5 h-5 text-foreground" />
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="w-full bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-accent-foreground font-semibold py-4 text-lg flex items-center justify-center gap-3 transition-all duration-200 hover:scale-105"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Adicionar ao Carrinho
                </Button>

                <Button
                  variant="outline"
                  className="w-full py-4 text-lg flex items-center justify-center gap-3 border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                  onClick={() => {
                    handleAddToCart();
                    window.location.href = '/cart';
                  }}
                >
                  <Zap className="w-6 h-6" />
                  Comprar Agora
                </Button>
              </div>
            )}

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Truck className="w-6 h-6 text-accent" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Entrega Expressa</p>
                  <p className="text-xs text-muted-foreground">Em até 24h</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Shield className="w-6 h-6 text-accent" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Garantia</p>
                  <p className="text-xs text-muted-foreground">12 meses</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <CreditCard className="w-6 h-6 text-accent" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Parcelamento</p>
                  <p className="text-xs text-muted-foreground">Até 12x</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Zap className="w-6 h-6 text-accent" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Produto Original</p>
                  <p className="text-xs text-muted-foreground">Lacrado</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="border-b border-border">
            <div className="flex space-x-8">
              {[
                { id: 'description', label: 'Descrição' },
                { id: 'specifications', label: 'Especificações' },
                { id: 'reviews', label: `Avaliações (${totalReviews})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-4 px-2 font-semibold transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? "text-accent border-accent"
                      : "text-muted-foreground border-transparent hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            {activeTab === 'description' && (
              <div className="prose prose-lg max-w-none">
                <div className="bg-card rounded-lg p-8 border border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Sobre o Produto</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {product.description || "Este smartphone representa o que há de mais avançado em tecnologia móvel. Com design elegante e performance excepcional, ele oferece uma experiência de uso incomparável."}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="space-y-3">
                      <h4 className="font-bold text-foreground">Principais Características:</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-accent" />
                          Performance ultra-rápida
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-accent rounded-full" />
                          Câmera profissional
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-accent rounded-full" />
                          Bateria de longa duração
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-accent rounded-full" />
                          Design premium
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-bold text-foreground">Na Caixa:</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Smartphone {product.name}</li>
                        <li>• Carregador rápido</li>
                        <li>• Cabo USB-C</li>
                        <li>• Fones de ouvido</li>
                        <li>• Manual do usuário</li>
                        <li>• Garantia do fabricante</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">Especificações Técnicas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {Object.entries(specifications).map(([key, value], index) => (
                    <div key={index} className="flex justify-between py-3 border-b border-border last:border-b-0">
                      <span className="text-muted-foreground font-medium">{key}</span>
                      <span className="font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="bg-card rounded-lg p-8 border border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Avaliações dos Clientes</h3>
                  
                  <div className="flex items-center gap-6 mb-8">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-accent">{averageRating}</p>
                      <div className="flex items-center mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-5 h-5 ${
                              star <= Math.floor(averageRating) 
                                ? "fill-yellow-400 text-yellow-400" 
                                : "text-gray-300"
                            }`} 
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{totalReviews} avaliações</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                            <span className="font-semibold text-accent">{review.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{review.name}</p>
                            <div className="flex items-center">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                  key={star} 
                                  className={`w-4 h-4 ${
                                    star <= review.rating 
                                      ? "fill-yellow-400 text-yellow-400" 
                                      : "text-gray-300"
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}