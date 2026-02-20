import React, { useState } from 'react';
import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Truck, Shield, Star, TrendingUp, Clock, Tag } from 'lucide-react';
import { FastshopHeader } from '@/components/fastshop';

interface PromotionCardProps {
  title: string;
  description: string;
  discount: string;
  originalPrice: number;
  promotionalPrice: number;
  image: string;
  category: string;
  badge?: string;
  timeLeft?: string;
}

function PromotionCard({ 
  title, 
  description, 
  discount, 
  originalPrice, 
  promotionalPrice, 
  image, 
  category, 
  badge, 
  timeLeft 
}: PromotionCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="promotion-card overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 bg-[var(--fastshop-gray-100)] border border-[var(--fastshop-gray-300)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {/* Badge and time left */}
        <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-start">
          <div className="space-y-2">
            {badge && (
              <Badge className="bg-[#2D0879] text-white text-xs font-bold px-2 py-1">
                <Zap className="w-3 h-3 mr-1" />
                {badge}
              </Badge>
            )}
            {timeLeft && (
              <Badge className="bg-[#45D13E] text-black text-xs font-bold px-2 py-1">
                <Clock className="w-3 h-3 mr-1" />
                {timeLeft}
              </Badge>
            )}
          </div>
          <Badge className="bg-[#45D13E] text-black text-xs font-bold px-2 py-1">
            <Tag className="w-3 h-3 mr-1" />
            {discount}
          </Badge>
        </div>

        {/* Product image */}
        <div className="aspect-square bg-gradient-to-br from-[var(--fastshop-gray-100)] to-[var(--fastshop-gray-200)] relative overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-300 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
        </div>

        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center p-4 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button className="bg-[#45D13E] text-black hover:bg-[#59ff9c] font-bold">
            Ver Oferta
          </Button>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Category */}
        <Badge className="bg-[var(--fastshop-gray-200)] text-[#45D13E] text-xs font-medium border border-[var(--fastshop-gray-300)]">
          {category}
        </Badge>

        {/* Title and description */}
        <div className="space-y-2">
          <h3 className="font-bold text-lg text-[var(--fastshop-gray-900)] line-clamp-2 group-hover:text-[#45D13E] transition-colors">
            {title}
          </h3>
          <p className="text-sm text-[var(--fastshop-gray-500)] line-clamp-2">
            {description}
          </p>
        </div>

        {/* Price section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#45D13E]">
              R$ {promotionalPrice.toFixed(2)}
            </span>
            <span className="text-sm text-[var(--fastshop-gray-500)] line-through">
              R$ {originalPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#45D13E] font-medium">
            <TrendingUp className="w-3 h-3" />
            <span>Economia de R$ {(originalPrice - promotionalPrice).toFixed(2)}</span>
          </div>
        </div>

        {/* Features */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--fastshop-gray-300)]">
          <div className="flex items-center gap-1 text-xs text-[var(--fastshop-gray-500)]">
            <Truck className="w-3 h-3" />
            <span>Frete Grátis</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[var(--fastshop-gray-500)]">
            <Shield className="w-3 h-3" />
            <span>Garantia</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PromotionsPage() {
  const promotions: PromotionCardProps[] = [
    {
      title: "iPhone 15 Pro Max 256GB - Prata",
      description: "O iPhone mais avançado com chip A17 Pro, câmera de 48MP e design em titânio. Promoção por tempo limitado!",
      discount: "15% OFF",
      originalPrice: 11999.00,
      promotionalPrice: 10199.15,
      image: "/product-images/iphone15promax-natural.svg",
      category: "iPhone",
      badge: "Mais Vendido",
      timeLeft: "Termina em 2h"
    },
    {
      title: "Xiaomi 14 Ultra 512GB - Preto",
      description: "Smartphone com câmera Leica de 50MP, processador Snapdragon 8 Gen 3 e carregamento rápido de 90W.",
      discount: "20% OFF",
      originalPrice: 7999.00,
      promotionalPrice: 6399.20,
      image: "/product-images/xiaomi14-ultra-black.svg",
      category: "Xiaomi",
      badge: "Lançamento",
      timeLeft: "Últimas unidades"
    },
    {
      title: "Realme GT Neo 5 256GB - Branco",
      description: "Performance excepcional com carregamento ultra-rápido de 240W. Display AMOLED de 144Hz perfeito para jogos.",
      discount: "25% OFF",
      originalPrice: 4299.00,
      promotionalPrice: 3224.25,
      image: "/product-images/realme-gt-neo5-white.svg",
      category: "Realme",
      badge: "Gamer",
      timeLeft: "Apenas hoje"
    },
    {
      title: "Redmi Note 13 Pro 128GB - Verde",
      description: "Câmera de 200MP, processador Snapdragon 7s Gen 2 e bateria de 5100mAh. O melhor custo-benefício do mercado.",
      discount: "30% OFF",
      originalPrice: 2999.00,
      promotionalPrice: 2099.30,
      image: "/product-images/redmi-note13pro-green.svg",
      category: "Redmi",
      badge: "Oferta Relâmpago",
      timeLeft: "45 min restantes"
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--fastshop-secondary)] text-[var(--fastshop-gray-800)]">
      <FastshopHeader />
      <div className="border-b border-[var(--fastshop-gray-300)]">
        <div className="container mx-auto px-4 py-10">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#2D0879] text-white px-4 py-2 rounded-full">
              <Zap className="w-5 h-5" />
              <span className="font-bold">PROMOÇÕES RELÂMPAGO</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#45D13E]">
              Ofertas Imperdíveis
            </h1>
            <p className="text-lg text-[var(--fastshop-gray-500)] max-w-2xl mx-auto">
              Aproveite os melhores preços em smartphones das marcas mais populares. 
              Promoções por tempo limitado!
            </p>
          </div>
        </div>
      </div>

      {/* Promotions Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {promotions.map((promotion, index) => (
            <PromotionCard key={index} {...promotion} />
          ))}
        </div>
      </div>

      <div className="bg-[var(--fastshop-gray-100)] border-t border-[var(--fastshop-gray-300)]">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <Star className="w-12 h-12 mx-auto text-[#45D13E]" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#45D13E]">
              Não perca essas ofertas!
            </h2>
            <p className="text-lg text-[var(--fastshop-gray-500)]">
              Entregamos em todo Unaí e região. Parcelamos em até 12x sem juros.
              Garantia de 1 ano em todos os produtos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop" className="fastshop-btn fastshop-btn-primary">
                Ver todos os produtos
              </Link>
              <Link href="/contato" className="fastshop-btn fastshop-btn-outline">
                Falar com vendedor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
