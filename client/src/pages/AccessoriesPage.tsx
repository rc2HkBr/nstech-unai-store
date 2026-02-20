import React, { useState } from 'react';
import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Smartphone, 
  Zap, 
  Headphones, 
  Battery, 
  Usb, 
  HardDrive, 
  Shield, 
  Cable,
  Star,
  ShoppingCart,
  Tag
} from 'lucide-react';

interface AccessoryProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  subcategory: string;
  description: string;
  rating: number;
  reviews: number;
  badge?: string;
}

interface AccessorySubcategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  color: string;
}

function AccessoryCard({ product }: { product: AccessoryProduct }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="accessory-card overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-red-500 text-white text-xs font-bold px-2 py-1">
              <Tag className="w-3 h-3 mr-1" />
              {product.badge}
            </Badge>
          </div>
        )}

        {/* Product image */}
        <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-300 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />
        </div>

        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center p-4 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button className="bg-white text-black hover:bg-gray-100 font-bold w-full">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Adicionar
          </Button>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Subcategory */}
        <Badge className="bg-blue-100 text-blue-800 text-xs font-medium">
          {product.subcategory}
        </Badge>

        {/* Title and description */}
        <div className="space-y-2">
          <h3 className="font-bold text-base text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${
                i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`} 
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Price section */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-green-600">
              R$ {product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                R$ {product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {product.originalPrice && (
            <div className="text-xs text-green-600 font-medium">
              Economia de R$ {(product.originalPrice - product.price).toFixed(2)}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function SubcategoryFilter({ subcategories, selectedSubcategory, onSelectSubcategory }: {
  subcategories: AccessorySubcategory[];
  selectedSubcategory: string;
  onSelectSubcategory: (subcategory: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <Button
        variant={selectedSubcategory === 'all' ? 'default' : 'outline'}
        onClick={() => onSelectSubcategory('all')}
        className="flex items-center gap-2"
      >
        <Smartphone className="w-4 h-4" />
        Todos ({subcategories.reduce((sum, cat) => sum + cat.count, 0)})
      </Button>
      {subcategories.map(subcategory => (
        <Button
          key={subcategory.id}
          variant={selectedSubcategory === subcategory.id ? 'default' : 'outline'}
          onClick={() => onSelectSubcategory(subcategory.id)}
          className={`flex items-center gap-2 ${subcategory.color}`}
        >
          <subcategory.icon className="w-4 h-4" />
          {subcategory.name} ({subcategory.count})
        </Button>
      ))}
    </div>
  );
}

export default function AccessoriesPage() {
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

  const subcategories: AccessorySubcategory[] = [
    {
      id: 'carregadores',
      name: 'Carregadores',
      icon: Battery,
      count: 15,
      color: 'text-red-600 border-red-200 hover:bg-red-50'
    },
    {
      id: 'cabos',
      name: 'Cabos',
      icon: Cable,
      count: 12,
      color: 'text-blue-600 border-blue-200 hover:bg-blue-50'
    },
    {
      id: 'cartoes-memoria',
      name: 'Cartões SD',
      icon: HardDrive,
      count: 8,
      color: 'text-green-600 border-green-200 hover:bg-green-50'
    },
    {
      id: 'peliculas',
      name: 'Películas',
      icon: Shield,
      count: 20,
      color: 'text-purple-600 border-purple-200 hover:bg-purple-50'
    },
    {
      id: 'fones-bluetooth',
      name: 'Fones Bluetooth',
      icon: Headphones,
      count: 10,
      color: 'text-orange-600 border-orange-200 hover:bg-orange-50'
    }
  ];

  const accessories: AccessoryProduct[] = [
    {
      id: '1',
      name: 'Carregador Wireless 15W Fast Charge',
      price: 89.90,
      originalPrice: 129.90,
      image: '/product-images/acessorio-carregador-wireless.svg',
      category: 'acessorios',
      subcategory: 'carregadores',
      description: 'Carregador wireless com suporte para fast charging até 15W. Compatível com iPhone, Samsung e outros.',
      rating: 4.5,
      reviews: 128,
      badge: 'Mais Vendido'
    },
    {
      id: '2',
      name: 'Cabo USB-C 1.5m 100W Fast Charging',
      price: 39.90,
      originalPrice: 59.90,
      image: '/product-images/acessorio-cabo-usb-c.svg',
      category: 'acessorios',
      subcategory: 'cabos',
      description: 'Cabo USB-C de alta qualidade com suporte para carregamento rápido de até 100W.',
      rating: 4.7,
      reviews: 95,
      badge: 'Promoção'
    },
    {
      id: '3',
      name: 'Micro SD Card Samsung EVO Plus 256GB',
      price: 149.90,
      originalPrice: 199.90,
      image: '/product-images/acessorio-microsd-256gb.svg',
      category: 'acessorios',
      subcategory: 'cartoes-memoria',
      description: 'Cartão de memória Samsung EVO Plus com 256GB, UHS-I U3, ideal para smartphones e câmeras.',
      rating: 4.8,
      reviews: 203,
      badge: 'Lançamento'
    },
    {
      id: '4',
      name: 'Película de Vidro 9H Premium Protection',
      price: 29.90,
      originalPrice: 49.90,
      image: '/product-images/acessorio-pelicula-vidro.svg',
      category: 'acessorios',
      subcategory: 'peliculas',
      description: 'Película de vidro temperado 9H com proteção premium e kit de aplicação incluído.',
      rating: 4.6,
      reviews: 167,
      badge: 'Essencial'
    },
    {
      id: '5',
      name: 'Fone Bluetooth ANC 40h Battery',
      price: 199.90,
      originalPrice: 299.90,
      image: '/product-images/acessorio-fone-bluetooth.svg',
      category: 'acessorios',
      subcategory: 'fones-bluetooth',
      description: 'Fone de ouvido bluetooth com cancelamento de ruído ativo e bateria de 40 horas.',
      rating: 4.9,
      reviews: 312,
      badge: 'Premium'
    }
  ];

  const filteredAccessories = selectedSubcategory === 'all' 
    ? accessories 
    : accessories.filter(item => item.subcategory === selectedSubcategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full">
              <Zap className="w-5 h-5" />
              <span className="font-bold">ACESSÓRIOS PREMIUM</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Complete Seu Smartphone
            </h1>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Os melhores acessórios para proteger, carregar e maximizar a experiência do seu celular. 
              Qualidade garantida e entrega rápida em Unaí.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Subcategory Filter */}
        <SubcategoryFilter 
          subcategories={subcategories}
          selectedSubcategory={selectedSubcategory}
          onSelectSubcategory={setSelectedSubcategory}
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {filteredAccessories.map(accessory => (
            <AccessoryCard key={accessory.id} product={accessory} />
          ))}
        </div>

        {/* Empty State */}
        {filteredAccessories.length === 0 && (
          <div className="text-center py-12">
            <Smartphone className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Nenhum acessório encontrado</h3>
            <p className="text-gray-500">Tente selecionar outra subcategoria.</p>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex justify-center gap-4 mb-6">
              {subcategories.slice(0, 3).map(subcategory => (
                <div key={subcategory.id} className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <subcategory.icon className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-medium">{subcategory.name}</p>
                </div>
              ))}
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold">
              Proteja e potencialize seu celular!
            </h2>
            
            <p className="text-lg opacity-90">
              Entregamos em todo Unaí e região. Parcelamos em até 12x sem juros.
              Garantia de 6 meses em todos os acessórios.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Ver smartphones
              </Link>
              <Link href="/contato" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors">
                Falar com vendedor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}