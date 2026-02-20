import React, { useState, useMemo, useEffect } from 'react';
import { useRoute } from 'wouter';
import { FastshopHeader, FastshopProductCard, FastshopFilterSidebar, FastshopBreadcrumb, FastshopPagination } from '@/components/fastshop';
import { trpc } from '@/lib/trpc';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';
import { Search } from 'lucide-react';

interface Filters {
  categories: string[];
  brands: string[];
  priceRanges: string[];
  status: string[];
}

const FastshopProductsPage: React.FC = () => {
  const { addToCart } = useCart();
  const [match, params] = useRoute("/category/:slug");
  
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('score_desc');
  const [filters, setFilters] = useState<Filters>({
    categories: match && params?.slug ? [params.slug] : [],
    brands: [],
    priceRanges: [],
    status: [],
  });
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

  // Atualizar filtros quando a rota mudar (navegação entre categorias)
  useEffect(() => {
    if (match && params?.slug) {
      setFilters({
        categories: [params.slug],
        brands: [],
        priceRanges: [],
        status: []
      });
      setSearchTerm('');
    }
  }, [match, params?.slug]);

  // Fetch data from backend
  const { data: dbProducts, isLoading: isLoadingProducts } = trpc.products.list.useQuery({});
  const { data: dbCategories, isLoading: isLoadingCategories } = trpc.categories.list.useQuery();

  // Process data
  const products = useMemo(() => {
    if (!dbProducts || !dbCategories) return [];

    return dbProducts.map((p: any) => {
      const category = dbCategories.find((c: any) => c.id === p.categoryId);
      return {
        id: p.id,
        name: p.name,
        price: parseFloat(p.price),
        originalPrice: parseFloat(p.price) * 1.15, // Simulating original price
        image: p.images && p.images.length > 0 ? p.images[0] : '/api/placeholder/300/300',
        installments: `12x de R$ ${(parseFloat(p.price) / 12).toFixed(2)} sem juros`,
        discount: 15,
        category: category?.slug || 'outros',
        brand: category?.name || 'Genérico',
        stock: p.stock,
        slug: p.slug
      };
    });
  }, [dbProducts, dbCategories]);

  useEffect(() => {
    if (products.length > 0) {
      const max = Math.max(...products.map((p: any) => p.price));
      setPriceRange({ min: 0, max });
    }
  }, [products]);

  // Derived filter options
  const categoryOptions = useMemo(() => {
    if (!dbCategories || !products) return [];
    
    // Group categories/brands (in our seed, categories ARE brands essentially)
    // But for the filter sidebar, we might want to separate them if we had subcategories
    // For now, let's use the categories as brands/categories
    return dbCategories.map((c: any) => ({
      id: c.slug,
      name: c.name,
      count: products.filter((p: any) => p.category === c.slug).length
    })).filter(c => c.count > 0);
  }, [dbCategories, products]);

  const brandOptions = useMemo(() => {
     // Since our categories are basically brands (iPhone, Xiaomi, etc.)
     return categoryOptions;
  }, [categoryOptions]);

  const priceRangeOptions = [
    { id: '0-1000', label: 'Até R$ 1.000', min: 0, max: 1000 },
    { id: '1000-2000', label: 'R$ 1.000 a R$ 2.000', min: 1000, max: 2000 },
    { id: '2000-3000', label: 'R$ 2.000 a R$ 3.000', min: 2000, max: 3000 },
    { id: '3000-5000', label: 'R$ 3.000 a R$ 5.000', min: 3000, max: 5000 },
    { id: '5000+', label: 'Acima de R$ 5.000', min: 5000, max: Infinity },
  ];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter((product: any) => {
      // Search
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Category/Brand Filter
      // Note: In our seed data, category IS brand (iPhone, Xiaomi...)
      // The Sidebar passes 'categories' and 'brands' filters.
      // We check if the product's category matches any selected category OR brand
      const hasCategoryFilter = filters.categories.length > 0;
      const hasBrandFilter = filters.brands.length > 0;
      
      let matchesCategory = true;
      if (hasCategoryFilter) {
        matchesCategory = filters.categories.includes(product.category);
      }
      
      let matchesBrand = true;
      if (hasBrandFilter) {
        // Here we match product.category (slug) against selected brands (slugs)
        matchesBrand = filters.brands.includes(product.category);
      }

      // Price Filter
      const matchesPrice = filters.priceRanges.length === 0 || filters.priceRanges.some(rangeId => {
        const range = priceRangeOptions.find(r => r.id === rangeId);
        if (!range) return false;
        return product.price >= range.min && product.price <= range.max;
      });

      const matchesSlider = product.price >= priceRange.min && product.price <= priceRange.max;

      const matchesStatus = filters.status.length === 0 || (
        (filters.status.includes('ready') && product.stock > 0) ||
        (filters.status.includes('order') && product.stock === 0)
      );
      
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesSlider && matchesStatus;
    });
  }, [products, searchTerm, filters, priceRange, priceRangeOptions]);

  // Sorting Logic
  const sortedProducts = useMemo(() => {
    const items = [...filteredProducts];
    switch (sortBy) {
      case 'price_asc':
        return items.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return items.sort((a, b) => b.price - a.price);
      case 'name_asc':
        return items.sort((a, b) => a.name.localeCompare(b.name));
      case 'name_desc':
        return items.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return items; // Default order (relevance/id)
    }
  }, [filteredProducts, sortBy]);

  // Pagination
  const productsPerPage = 12;
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = sortedProducts.slice(startIndex, startIndex + productsPerPage);

  const handleFilterChange = (type: string, value: string, checked: boolean) => {
    const filterKey = type as keyof Filters;
    setFilters(prev => ({
      ...prev,
      [filterKey]: checked 
        ? [...prev[filterKey], value]
        : prev[filterKey].filter(item => item !== value)
    }));
    setCurrentPage(1); // Reset to first page on filter change
  };

  const handlePriceChange = (min: number, max: number) => {
    setPriceRange({ min, max });
    setCurrentPage(1);
  };

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault(); // Prevent navigation to product detail
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Celulares', href: '/shop' },
    ...(filters.brands.length === 1 ? [{ label: filters.brands[0] }] : []),
  ];

  if (isLoadingProducts || isLoadingCategories) {
    return (
      <div className="min-h-screen bg-[var(--fastshop-white)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--fastshop-primary)]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--fastshop-white)]">
      <FastshopHeader />
      
      <div className="container mx-auto px-4 py-8">
        <FastshopBreadcrumb items={breadcrumbItems} className="mb-6" />
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <FastshopFilterSidebar
              categories={categoryOptions}
              brands={brandOptions}
              priceRanges={priceRangeOptions.map(r => ({ ...r, count: undefined }))} // Optional: calculate counts for price ranges
              priceRange={priceRange}
              maxPrice={priceRange.max}
              selectedFilters={filters}
              onFilterChange={handleFilterChange}
              onPriceChange={handlePriceChange}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header com busca e ordenação */}
            <div className="bg-[var(--fastshop-gray-50)] rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
                <h1 className="text-2xl font-bold text-[var(--fastshop-gray-800)]">
                  Produtos ({filteredProducts.length} resultados)
                </h1>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-[var(--fastshop-gray-300)] bg-[var(--fastshop-gray-50)] text-[var(--fastshop-gray-800)] rounded-md px-3 py-2 text-sm w-full sm:w-auto"
                >
                  <option value="score_desc">Mais relevantes</option>
                  <option value="price_asc">Menor preço</option>
                  <option value="price_desc">Maior preço</option>
                  <option value="name_asc">Nome A-Z</option>
                  <option value="name_desc">Nome Z-A</option>
                </select>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--fastshop-gray-400)] w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[var(--fastshop-gray-300)] bg-[var(--fastshop-gray-50)] text-[var(--fastshop-gray-800)] rounded-lg focus:ring-2 focus:ring-[var(--fastshop-primary)] focus:border-[var(--fastshop-primary)]"
                />
              </div>
            </div>

            {/* Products Grid */}
            {currentProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {currentProducts.map(product => (
                  <FastshopProductCard
                    key={product.id}
                    {...product}
                    id={String(product.id)}
                    onAddToCart={(e) => handleAddToCart(e, product)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">Nenhum produto encontrado com os filtros selecionados.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <FastshopPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FastshopProductsPage;
