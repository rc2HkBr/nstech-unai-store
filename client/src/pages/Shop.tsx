import { Link, useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Smartphone, ChevronLeft } from "lucide-react";
import { ReadyDeliverySticker } from "@/components/ReadyDeliverySticker";

export default function Shop() {
  const [match, params] = useRoute("/category/:slug");
  const slug = match ? params.slug : undefined;
  const [, setLocation] = useLocation();

  const { data: categories } = trpc.categories.list.useQuery();
  
  // Determine selected category based on URL slug
  const selectedCategory = categories?.find(c => c.slug === slug)?.id;

  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery(
    selectedCategory ? { categoryId: selectedCategory } : undefined,
    {
      // Only fetch if we don't have a slug (show all) OR if we resolved the slug to an ID
      enabled: !slug || !!selectedCategory
    }
  );

  const handleCategoryClick = (categorySlug?: string) => {
    if (categorySlug) {
      setLocation(`/category/${categorySlug}`);
    } else {
      setLocation("/shop");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-6">
        <div className="container">
          <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-4">
              <ChevronLeft className="w-5 h-5" />
              Voltar
          </Link>
          <h1 className="text-4xl font-bold text-foreground">Catálogo de Celulares</h1>
          <p className="text-muted-foreground mt-2">
            {selectedCategory 
              ? `Filtrando por: ${categories?.find(c => c.id === selectedCategory)?.name}`
              : "Explore todos os nossos produtos"}
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filtros */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 border border-border sticky top-20">
              <h2 className="font-bold text-foreground mb-4">Filtrar por Categoria</h2>
              
              <div className="space-y-2">
                <button
                  onClick={() => handleCategoryClick(undefined)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === undefined
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-muted text-foreground"
                  }`}
                >
                  Todas as Categorias
                </button>
                
                {categories?.map(category => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.slug)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-muted text-foreground"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content - Products Grid */}
          <div className="lg:col-span-3">
            {productsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="product-card h-80 bg-muted animate-pulse rounded-lg" />
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product: any) => (
                  <Link key={product.id} href={`/product/${product.slug}`} className="product-card overflow-hidden group h-full flex flex-col relative">
                      {/* Pronta Entrega Sticker */}
                      {product.stock > 0 && (
                        <div className="absolute top-2 right-2 z-10">
                          <ReadyDeliverySticker />
                        </div>
                      )}
                      
                      <div className="bg-muted h-48 flex items-center justify-center overflow-hidden flex-shrink-0">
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
                      <div className="p-4 space-y-2 flex-1 flex flex-col">
                        <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{product.description}</p>
                        
                        {/* Especificações resumidas */}
                        {product.specifications && Object.entries(product.specifications).slice(0, 2).map(([key, value]: any) => (
                          <div key={key} className="text-xs text-muted-foreground">
                            <span className="font-semibold">{key}:</span> {value}
                          </div>
                        ))}
                        
                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <span className="text-xl font-bold text-accent">
                            R$ {parseFloat(product.price).toFixed(2)}
                          </span>
                          <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                            {product.stock > 0 ? "Em estoque" : "Indisponível"}
                          </span>
                        </div>
                      </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Smartphone className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Nenhum produto encontrado</h3>
                <p className="text-muted-foreground mb-6">
                  {slug && !selectedCategory 
                    ? "Categoria não encontrada." 
                    : "Tente selecionar outra categoria ou volte mais tarde."}
                </p>
                <button
                  onClick={() => handleCategoryClick(undefined)}
                  className="text-accent hover:text-accent/80 font-semibold"
                >
                  Ver todos os produtos
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
