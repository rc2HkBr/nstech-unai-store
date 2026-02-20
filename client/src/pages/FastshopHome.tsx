import React from 'react';
import { Link } from 'wouter';
import { Smartphone, ShoppingCart, Sparkles } from 'lucide-react';
import { FastshopHeader, FastshopProductCard } from '@/components/fastshop';
import SEO from '@/components/SEO/SEO';
import Analytics from '@/components/Analytics/Analytics';
import { trpc } from '@/lib/trpc';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  installments?: string;
  discount?: number;
  category: string;
  brand: string;
  stock: number;
  featured?: boolean;
  slug?: string;
}

const FastshopHomePage: React.FC = () => {
  const { addToCart } = useCart();
  // Buscar produtos do backend
  const { data: products, isLoading } = trpc.products.list.useQuery();
  const { data: categories } = trpc.categories.list.useQuery();
  const { data: siteSettings } = trpc.site.getSettings.useQuery();

  // Mock data para fallback caso não haja produtos no banco ainda
  const mockFeaturedProducts: Product[] = [
    {
      id: '1',
      name: 'iPhone 17 Pro Max (512GB) Laranja-Cósmico',
      price: 12599.10,
      originalPrice: 13999.00,
      image: '/product-images/iphone15promax-natural.svg',
      installments: '12x de R$ 1.049,93 sem juros',
      discount: 10,
      category: 'iphone',
      brand: 'Apple',
      stock: 5,
      featured: true,
      slug: 'iphone-17-pro-max-512gb-laranja-cosmico'
    },
    {
      id: '2',
      name: 'iPhone 17 Apple (256GB) Preto',
      price: 6980.00,
      originalPrice: 8818.95,
      image: '/product-images/iphone15pro-blue.svg',
      installments: '12x de R$ 581,67 sem juros',
      discount: 21,
      category: 'iphone',
      brand: 'Apple',
      stock: 10,
      featured: true,
      slug: 'iphone-17-apple-256gb-preto'
    },
    {
      id: '3',
      name: 'Xiaomi 14 Ultra 512GB Preto',
      price: 7249.00,
      originalPrice: 10499.00,
      image: '/product-images/xiaomi14-ultra-black.svg',
      installments: '12x de R$ 604,08 sem juros',
      discount: 31,
      category: 'xiaomi',
      brand: 'Xiaomi',
      stock: 3,
      featured: true,
      slug: 'xiaomi-14-ultra-512gb-preto'
    },
    {
      id: '4',
      name: 'Realme GT Neo 5 256GB Branco',
      price: 4499.00,
      originalPrice: 5523.11,
      image: '/product-images/realme-gt-neo5-white.svg',
      installments: '12x de R$ 374,92 sem juros',
      discount: 19,
      category: 'realme',
      brand: 'Realme',
      stock: 15,
      featured: true,
      slug: 'realme-gt-neo5-256gb-branco'
    },
  ];

  const categoriesData = categories && categories.length > 0
    ? categories.map((cat: any) => ({
        name: cat.name,
        slug: cat.slug,
        count: products?.filter((p: any) => p.categoryId === cat.id).length || 0
      }))
    : [
        { name: 'Xiaomi', slug: 'xiaomi', count: 0 },
        { name: 'Redmi', slug: 'redmi', count: 0 },
        { name: 'Realme', slug: 'realme', count: 0 },
        { name: 'iPhone', slug: 'iphone', count: 0 },
        { name: 'Acessórios', slug: 'acessorios', count: 0 },
      ];

  const categoryLogos: Record<string, string> = {
    iphone: '/brand-logos/apple.svg',
    xiaomi: '/brand-logos/xiaomi.svg',
    redmi: '/brand-logos/redmi.svg',
    realme: '/brand-logos/realme.svg',
    acessorios: '/brand-logos/acessorios.svg'
  };

  // Usar produtos do banco se existirem, senão usar mock
  const displayProducts = (products && products.length > 0) ? products.map((p: any) => ({
    ...p,
    price: parseFloat(p.price),
    // Adicionar campos extras se necessário ou adaptar o tipo
    installments: `12x de R$ ${(parseFloat(p.price) / 12).toFixed(2)} sem juros`,
    originalPrice: parseFloat(p.price) * 1.2, // Simular preço original
    discount: 20
  })) : mockFeaturedProducts;

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault(); // Evitar navegação se clicar no botão
    addToCart({
      id: Number(product.id), // Ensure ID is number if hook expects number
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  const readyProducts = displayProducts.filter((p: any) => p.stock > 0).slice(0, 8);
  const preorderProducts = displayProducts.filter((p: any) => p.stock === 0).slice(0, 4);
  const accessoriesProducts = displayProducts.filter((p: any) => p.category === 'acessorios').slice(0, 4);

  const heroImageUrl = siteSettings?.heroBannerUrl || '/product-images/iphone17promax-front.svg';

  return (
    <div className="min-h-screen bg-[var(--fastshop-white)] text-[var(--fastshop-gray-800)] flex flex-col">
      <SEO />
      <Analytics 
        googleAnalyticsId="G-XXXXXXXXXX"
        facebookPixelId="1234567890123456"
      />
      <FastshopHeader />

      <section className="min-h-[85vh] flex items-center bg-[var(--fastshop-secondary)] border-b border-[var(--fastshop-gray-300)]">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-[#45D13E]">
                <Sparkles className="w-4 h-4" />
                N TECH
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-[#45D13E]">
                TECNOLOGIA NO
                <span className="block text-[var(--fastshop-gray-900)]">PRÓXIMO NÍVEL</span>
              </h1>
              <p className="text-lg lg:text-xl text-[var(--fastshop-gray-600)] max-w-xl">
                Smartphones premium com pronta entrega e encomenda garantida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop" className="fastshop-btn fastshop-btn-primary">
                  Comprar Agora
                </Link>
                <Link href="/promocoes" className="fastshop-btn fastshop-btn-outline">
                  Ver Ofertas
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-[#45D13E]/20 blur-3xl rounded-full"></div>
              <div className="relative bg-[var(--fastshop-gray-200)] rounded-3xl p-10 border border-[var(--fastshop-gray-300)]">
                <img src={heroImageUrl} alt="Smartphone em destaque" className="w-full h-[420px] object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[var(--fastshop-white)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categoriesData.map(category => (
              <Link key={category.slug} href={`/category/${category.slug}`} className="group block">
                <div className="bg-[var(--fastshop-gray-200)] rounded-2xl border border-[var(--fastshop-gray-300)] p-6 text-center transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[#45D13E]">
                  <div className="h-14 w-14 mx-auto mb-4 rounded-full bg-[var(--fastshop-gray-100)] flex items-center justify-center">
                    <img
                      src={categoryLogos[category.slug] || '/brand-logos/acessorios.svg'}
                      alt={category.name}
                      className="w-8 h-8"
                    />
                  </div>
                  <h3 className="text-base font-semibold text-[#45D13E]">{category.name}</h3>
                  <p className="text-xs text-[var(--fastshop-gray-500)]">{category.count} produtos</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--fastshop-gray-50)]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#45D13E]">Disponível Agora</h2>
              <p className="text-[var(--fastshop-gray-600)]">Pronta entrega com estoque local</p>
            </div>
            <Link href="/shop" className="fastshop-btn fastshop-btn-outline">Ver catálogo</Link>
          </div>
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#45D13E]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(readyProducts.length > 0 ? readyProducts : displayProducts).map((product: any) => (
                <FastshopProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={(e) => handleAddToCart(e, product)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-[var(--fastshop-white)]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#45D13E]">Importação Sob Encomenda</h2>
              <p className="text-[var(--fastshop-gray-600)]">Prazo estimado sob consulta</p>
            </div>
            <Link href="/shop" className="fastshop-btn fastshop-btn-outline">Ver opções</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(preorderProducts.length > 0 ? preorderProducts : displayProducts.slice(0, 4)).map((product: any) => (
              <div key={product.id} className="fastshop-product-card">
                <div className="relative">
                  <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full">Encomenda</span>
                  <img src={product.image} alt={product.name} className="fastshop-product-image" />
                </div>
                <div className="fastshop-product-info">
                  <h3 className="fastshop-product-title">{product.name}</h3>
                  <div className="mb-3">
                    {product.originalPrice && (
                      <span className="fastshop-product-price-original">R$ {product.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="fastshop-product-price">R$ {product.price.toFixed(2)}</span>
                  </div>
                  <button className="fastshop-btn fastshop-btn-outline w-full">
                    Solicitar Importação
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--fastshop-gray-50)]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#45D13E]">Acessórios</h2>
              <p className="text-[var(--fastshop-gray-600)]">Carregadores, capas e essenciais do dia a dia</p>
            </div>
            <Link href="/category/acessorios" className="fastshop-btn fastshop-btn-outline">Ver acessórios</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(accessoriesProducts.length > 0 ? accessoriesProducts : displayProducts.slice(0, 4)).map((product: any) => (
              <FastshopProductCard
                key={product.id}
                {...product}
                onAddToCart={(e) => handleAddToCart(e, product)}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#0B0B0D] text-[var(--fastshop-gray-600)] py-12 border-t border-[var(--fastshop-gray-300)]">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-[#45D13E] font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li><Link href="/shop" className="hover:text-[#45D13E]">Loja</Link></li>
              <li><Link href="/category/iphone" className="hover:text-[#45D13E]">iPhone</Link></li>
              <li><Link href="/category/xiaomi" className="hover:text-[#45D13E]">Xiaomi</Link></li>
              <li><Link href="/promocoes" className="hover:text-[#45D13E]">Ofertas</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[#45D13E] font-semibold mb-4">Institucional</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#45D13E]">Sobre a N TECH</a></li>
              <li><a href="#" className="hover:text-[#45D13E]">Garantia</a></li>
              <li><a href="#" className="hover:text-[#45D13E]">Trocas e Devoluções</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[#45D13E] font-semibold mb-4">Atendimento</h3>
            <ul className="space-y-2">
              <li>WhatsApp: (38) 99803-0547</li>
              <li>Unaí - MG</li>
              <li>Seg a Sáb: 9h às 19h</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[#45D13E] font-semibold mb-4">Redes Sociais</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#45D13E]">Instagram</a></li>
              <li><a href="#" className="hover:text-[#45D13E]">Facebook</a></li>
              <li><a href="#" className="hover:text-[#45D13E]">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-10 text-center text-sm text-[var(--fastshop-gray-500)]">
          © 2026 N TECH. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default FastshopHomePage;
