import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ShoppingCart, Star, Truck, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface CarouselProduct {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  rating: number;
  reviews: number;
  slug: string;
}

const iPhone17ProMax: CarouselProduct = {
  id: 'iphone-17-pro-max',
  name: 'iPhone 17 Pro Max (512GB) Laranja-Cósmico',
  price: 12599.10,
  images: [
    '/product-images/iphone17promax-front.svg',
    '/product-images/iphone17promax-back.svg',
    '/product-images/iphone17promax-side.svg',
    '/product-images/iphone17promax-camera.svg'
  ],
  description: 'O iPhone 17 Pro Max oferece performance excepcional, câmera profissional e design premium. Com 512GB de armazenamento e o exclusivo acabamento Laranja-Cósmico.',
  rating: 4.9,
  reviews: 234,
  slug: 'iphone-17-pro-max-512gb-laranja-cosmico'
};

export default function IPhone17ProMaxCarousel() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setDirection('next');
      setCurrentImageIndex((prev) => 
        prev === iPhone17ProMax.images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextImage = () => {
    setDirection('next');
    setCurrentImageIndex((prev) => 
      prev === iPhone17ProMax.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setDirection('prev');
    setCurrentImageIndex((prev) => 
      prev === 0 ? iPhone17ProMax.images.length - 1 : prev - 1
    );
  };

  const goToImage = (index: number) => {
    setDirection(index > currentImageIndex ? 'next' : 'prev');
    setCurrentImageIndex(index);
  };

  const getImageStyle = (index: number) => {
    if (index === currentImageIndex) {
      return 'opacity-100 scale-100';
    } else if (direction === 'next') {
      return index < currentImageIndex ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0';
    } else {
      return index > currentImageIndex ? 'translate-x-full opacity-0' : '-translate-x-full opacity-0';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <Card className="overflow-hidden bg-gradient-to-br from-gray-100 via-white to-gray-50 border-2 border-gray-200 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Carousel Section */}
          <div className="relative h-[500px] lg:h-[600px]">
            {/* Images */}
            <div className="relative w-full h-full overflow-hidden">
              {iPhone17ProMax.images.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    getImageStyle(index)
                  }`}
                >
                  <img
                    src={image}
                    alt={`${iPhone17ProMax.name} - Imagem ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 backdrop-blur-sm hover:bg-black/80 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 backdrop-blur-sm hover:bg-black/80 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {iPhone17ProMax.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentImageIndex
                      ? 'bg-white scale-125 shadow-lg'
                      : 'bg-white/60 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            {/* Auto-play indicator */}
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs hover:bg-black/80 transition-all duration-200"
              >
                {isAutoPlaying ? '⏸️' : '▶️'}
              </button>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="p-8 lg:p-12 text-gray-900 flex flex-col justify-center bg-white">
            {/* Badges */}
            <div className="flex gap-2 mb-4">
              <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                🔥 Mais Vendido
              </span>
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                ✨ Novo
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight text-gray-900">
              {iPhone17ProMax.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.floor(iPhone17ProMax.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 font-medium">
                {iPhone17ProMax.rating} ({iPhone17ProMax.reviews} avaliações)
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-8 leading-relaxed text-base">
              {iPhone17ProMax.description}
            </p>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl lg:text-5xl font-bold text-gray-900">
                  R$ {iPhone17ProMax.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-lg text-green-600 font-semibold bg-green-100 px-2 py-1 rounded">à vista</span>
              </div>
              <div className="text-sm text-gray-600 font-medium">
                ou 12x de R$ {(iPhone17ProMax.price / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Truck className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-800">Entrega em 24h</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-800">Garantia 12 meses</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="text-sm font-medium text-gray-800">4.9/5 avaliações</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Link href={`/product/${iPhone17ProMax.slug}`}>
                <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 text-lg font-semibold rounded-xl transition-all duration-200 hover:scale-105 shadow-lg">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Comprar Agora
                </Button>
              </Link>
              
              <div className="grid grid-cols-2 gap-3">
                <Link href="/shop">
                  <Button variant="outline" className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-lg font-medium">
                    Ver Catálogo
                  </Button>
                </Link>
                
                <a
                  href="https://wa.me/5538998030547"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50 py-3 rounded-lg font-medium">
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Image Counter */}
            <div className="mt-6 text-center">
              <span className="text-sm text-gray-500 font-medium">
                Imagem {currentImageIndex + 1} de {iPhone17ProMax.images.length}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}