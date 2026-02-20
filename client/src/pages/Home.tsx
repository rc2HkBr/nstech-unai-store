import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Smartphone, Zap, Truck, Shield } from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const { data: featuredProducts, isLoading: productsLoading } = trpc.products.list.useQuery({ featured: true });
  const { data: categories } = trpc.categories.list.useQuery();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card shadow-sm border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2">
              <img 
                src="/nstech-logo.svg" 
                alt="NSTECH UNAI" 
                className="h-12 w-auto"
              />
            </a>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/shop">
              <a className="text-foreground hover:text-accent transition-colors">Loja</a>
            </Link>
            <Link href="/cart">
              <a className="text-foreground hover:text-accent transition-colors">Carrinho</a>
            </Link>
            {user ? (
              <Link href="/admin">
                <a className="text-foreground hover:text-accent transition-colors">Painel</a>
              </Link>
            ) : null}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-accent/10 to-background py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Celulares de Qualidade em Unaí
              </h1>
              <p className="text-xl text-muted-foreground">
                Encontre os melhores modelos de celulares com preços incríveis. Parcelamos em até 12x no cartão de crédito.
              </p>
              <div className="flex gap-4">
                <Link href="/shop">
                  <a>
                    <Button className="btn-primary">
                      Explorar Catálogo
                    </Button>
                  </a>
                </Link>
                <Button variant="outline">Saiba Mais</Button>
              </div>
            </div>
            
            <div className="bg-accent/5 rounded-2xl h-96 flex items-center justify-center border-2 border-accent/20">
              <Smartphone className="w-40 h-40 text-accent/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { Icon: Zap, title: "Rápido", desc: "Entrega em até 24h" },
              { Icon: Shield, title: "Seguro", desc: "Produtos originais garantidos" },
              { Icon: Truck, title: "Frete", desc: "Entregamos todos os dias" },
              { Icon: Smartphone, title: "Variedade", desc: "Marcas e modelos variados" },
            ].map((feature, i) => (
              <div key={i} className="text-center space-y-3">
                <feature.Icon className="w-12 h-12 text-accent mx-auto" />
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="section-title">Destaque</h2>
            <p className="section-subtitle">Confira os modelos mais procurados</p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="product-card h-64 bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts?.map((product: any) => (
                <Link key={product.id} href={`/product/${product.slug}`}>
                  <a className="product-card overflow-hidden group">
                    <div className="bg-muted h-48 flex items-center justify-center overflow-hidden">
                      {product.images?.[0] ? (
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                      ) : (
                        <Smartphone className="w-20 h-20 text-muted-foreground" />
                      )}
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xl font-bold text-accent">
                          R$ {parseFloat(product.price).toFixed(2)}
                        </span>
                        <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                          {product.stock > 0 ? "Em estoque" : "Indisponível"}
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-card border-t border-border">
        <div className="container">
          <div className="mb-12">
            <h2 className="section-title">Categorias</h2>
            <p className="section-subtitle">Navegue por marca ou especificação</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories?.map(category => (
              <Link key={category.id} href={`/category/${category.slug}`}>
                <a className="p-6 bg-background border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-center">
                  <h3 className="font-semibold text-foreground">{category.name}</h3>
                  {category.description && (
                    <p className="text-sm text-muted-foreground mt-2">{category.description}</p>
                  )}
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold">Pronto para encontrar seu celular?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Navegue pelo nosso catálogo completo e encontre o celular perfeito com o melhor preço de Unaí.
          </p>
          <Link href="/shop">
            <a>
              <Button className="bg-accent-foreground text-accent hover:opacity-90">
                Ir para a Loja
              </Button>
            </a>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">NSTECH</h3>
              <p className="text-sm text-muted-foreground">
                Sua loja de celulares de confiança em Unaí, MG.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/shop"><a className="hover:text-accent">Loja</a></Link></li>
                <li><Link href="/cart"><a className="hover:text-accent">Carrinho</a></Link></li>
                <li><Link href="/about"><a className="hover:text-accent">Sobre</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>WhatsApp: (38) 99803-0547</li>
                <li>Unaí - MG</li>
                <li>Seg-Dom: 8h às 22h</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Redes Sociais</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://instagram.com/nstech_unai" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Instagram</a></li>
                <li><a href="https://wa.me/5538998030547" target="_blank" rel="noopener noreferrer" className="hover:text-accent">WhatsApp</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 NSTECH Unaí. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
