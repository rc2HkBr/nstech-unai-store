import React from 'react';
import { cn } from '@/lib/utils';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { Link } from 'wouter';
import { useCart } from '@/hooks/useCart';

interface FastshopHeaderProps {
  className?: string;
}

export const FastshopHeader: React.FC<FastshopHeaderProps> = ({ className }) => {
  const { cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={cn("fastshop-nav bg-[var(--fastshop-white)] shadow-md sticky top-0 z-50", className)}>
      <div className="fastshop-nav-container">
        {/* Logo */}
        <Link href="/" className="fastshop-nav-logo text-2xl font-bold text-[var(--fastshop-primary)]">
          NSTECH
        </Link>

        <nav className="fastshop-nav-menu hidden md:flex items-center gap-8">
          <Link href="/category/xiaomi" className="fastshop-nav-link uppercase tracking-wide text-sm hover:text-[var(--fastshop-primary)]">Xiaomi</Link>
          <Link href="/category/redmi" className="fastshop-nav-link uppercase tracking-wide text-sm hover:text-[var(--fastshop-primary)]">Redmi</Link>
          <Link href="/category/realme" className="fastshop-nav-link uppercase tracking-wide text-sm hover:text-[var(--fastshop-primary)]">Realme</Link>
          <Link href="/category/iphone" className="fastshop-nav-link uppercase tracking-wide text-sm hover:text-[var(--fastshop-primary)]">iPhone</Link>
          <Link href="/category/acessorios" className="fastshop-nav-link uppercase tracking-wide text-sm hover:text-[var(--fastshop-primary)]">Acessórios</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/shop" className="fastshop-nav-link text-[var(--fastshop-gray-700)] hover:text-[var(--fastshop-primary)]">
            <Search className="w-5 h-5" />
          </Link>
          <Link href="/account" className="fastshop-nav-link text-[var(--fastshop-gray-700)] hover:text-[var(--fastshop-primary)]">
            <User className="w-5 h-5" />
          </Link>
          <Link href="/cart" className="fastshop-nav-link relative text-[var(--fastshop-gray-700)] hover:text-[var(--fastshop-primary)]">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--fastshop-primary)] text-[var(--fastshop-secondary)] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

interface FastshopProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  installments?: string;
  discount?: number;
  slug?: string;
  className?: string;
  onAddToCart?: (e: React.MouseEvent) => void;
}

export const FastshopProductCard: React.FC<FastshopProductCardProps> = ({
  name,
  price,
  originalPrice,
  image,
  installments,
  discount,
  slug,
  className,
  onAddToCart,
}) => {
  const CardContent = () => (
    <>
      <div className="relative">
        {discount && (
          <span className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 text-xs font-bold rounded z-10">
            -{discount}%
          </span>
        )}
        <img 
          src={image} 
          alt={name}
          className="fastshop-product-image group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="fastshop-product-info">
        <h3 className="fastshop-product-title">{name}</h3>
        
        <div className="mb-3">
          {originalPrice && (
            <span className="fastshop-product-price-original">
              R$ {originalPrice.toFixed(2)}
            </span>
          )}
          <span className="fastshop-product-price">
            R$ {price.toFixed(2)}
          </span>
        </div>
        
        {installments && (
          <p className="fastshop-product-installments">{installments}</p>
        )}
        
        <button 
          onClick={onAddToCart}
          className="fastshop-btn fastshop-btn-primary w-full mt-4"
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </>
  );

  if (slug) {
    return (
      <Link href={`/product/${slug}`} className={cn("fastshop-product-card group cursor-pointer block", className)}>
        <CardContent />
      </Link>
    );
  }

  return (
    <div className={cn("fastshop-product-card group cursor-pointer", className)}>
      <CardContent />
    </div>
  );
};

interface FastshopFilterSidebarProps {
  categories: Array<{ id: string; name: string; count?: number }>;
  brands: Array<{ id: string; name: string; count?: number }>;
  priceRanges: Array<{ id: string; label: string; count?: number }>;
  priceRange: { min: number; max: number };
  maxPrice: number;
  selectedFilters: {
    categories: string[];
    brands: string[];
    priceRanges: string[];
    status: string[];
  };
  onFilterChange: (type: string, value: string, checked: boolean) => void;
  onPriceChange: (min: number, max: number) => void;
  className?: string;
}

export const FastshopFilterSidebar: React.FC<FastshopFilterSidebarProps> = ({
  categories,
  brands,
  priceRanges,
  priceRange,
  maxPrice,
  selectedFilters,
  onFilterChange,
  onPriceChange,
  className,
}) => {
  return (
    <aside className={cn("fastshop-filter-sidebar", className)}>
      <div className="fastshop-filter-group">
        <h3 className="fastshop-filter-title">Categorias</h3>
        {categories.map(category => (
          <div key={category.id} className="fastshop-filter-option">
            <input
              type="checkbox"
              id={`category-${category.id}`}
              checked={selectedFilters.categories.includes(category.id)}
              onChange={(e) => onFilterChange('categories', category.id, e.target.checked)}
              className="fastshop-filter-checkbox"
            />
            <label htmlFor={`category-${category.id}`} className="fastshop-filter-label">
              {category.name} {category.count && `(${category.count})`}
            </label>
          </div>
        ))}
      </div>

      <div className="fastshop-filter-group">
        <h3 className="fastshop-filter-title">Marcas</h3>
        {brands.map(brand => (
          <div key={brand.id} className="fastshop-filter-option">
            <input
              type="checkbox"
              id={`brand-${brand.id}`}
              checked={selectedFilters.brands.includes(brand.id)}
              onChange={(e) => onFilterChange('brands', brand.id, e.target.checked)}
              className="fastshop-filter-checkbox"
            />
            <label htmlFor={`brand-${brand.id}`} className="fastshop-filter-label">
              {brand.name} {brand.count && `(${brand.count})`}
            </label>
          </div>
        ))}
      </div>

      <div className="fastshop-filter-group">
        <h3 className="fastshop-filter-title">Faixa de Preço</h3>
        {priceRanges.map(range => (
          <div key={range.id} className="fastshop-filter-option">
            <input
              type="checkbox"
              id={`price-${range.id}`}
              checked={selectedFilters.priceRanges.includes(range.id)}
              onChange={(e) => onFilterChange('priceRanges', range.id, e.target.checked)}
              className="fastshop-filter-checkbox"
            />
            <label htmlFor={`price-${range.id}`} className="fastshop-filter-label">
              {range.label} {range.count && `(${range.count})`}
            </label>
          </div>
        ))}
        <div className="mt-4 space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              max={maxPrice}
              value={Math.floor(priceRange.min)}
              onChange={(e) => onPriceChange(Number(e.target.value), priceRange.max)}
              className="fastshop-search-input w-1/2"
            />
            <input
              type="number"
              min={0}
              max={maxPrice}
              value={Math.floor(priceRange.max)}
              onChange={(e) => onPriceChange(priceRange.min, Number(e.target.value))}
              className="fastshop-search-input w-1/2"
            />
          </div>
          <input
            type="range"
            min={0}
            max={maxPrice}
            value={Math.floor(priceRange.max)}
            onChange={(e) => onPriceChange(priceRange.min, Number(e.target.value))}
            className="w-full accent-[var(--fastshop-primary)]"
          />
        </div>
      </div>

      <div className="fastshop-filter-group">
        <h3 className="fastshop-filter-title">Status</h3>
        <div className="fastshop-filter-option">
          <input
            type="checkbox"
            id="status-ready"
            checked={selectedFilters.status.includes('ready')}
            onChange={(e) => onFilterChange('status', 'ready', e.target.checked)}
            className="fastshop-filter-checkbox"
          />
          <label htmlFor="status-ready" className="fastshop-filter-label">
            Pronta Entrega
          </label>
        </div>
        <div className="fastshop-filter-option">
          <input
            type="checkbox"
            id="status-order"
            checked={selectedFilters.status.includes('order')}
            onChange={(e) => onFilterChange('status', 'order', e.target.checked)}
            className="fastshop-filter-checkbox"
          />
          <label htmlFor="status-order" className="fastshop-filter-label">
            Encomenda
          </label>
        </div>
      </div>
    </aside>
  );
};

interface FastshopBreadcrumbProps {
  items: Array<{ label: string; href?: string }>;
  className?: string;
}

export const FastshopBreadcrumb: React.FC<FastshopBreadcrumbProps> = ({ items, className }) => {
  return (
    <nav className={cn("fastshop-breadcrumb", className)}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span className="fastshop-breadcrumb-separator">/</span>}
          {item.href ? (
            <a href={item.href} className="fastshop-breadcrumb-item">
              {item.label}
            </a>
          ) : (
            <span className="fastshop-breadcrumb-current">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

interface FastshopPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const FastshopPagination: React.FC<FastshopPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  
  return (
    <div className={cn("fastshop-pagination", className)}>
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="fastshop-pagination-item"
      >
        Anterior
      </button>
      
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "fastshop-pagination-item",
            page === currentPage ? "active" : ""
          )}
        >
          {page}
        </button>
      ))}
      
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="fastshop-pagination-item"
      >
        Próximo
      </button>
    </div>
  );
};

export default {
  FastshopHeader,
  FastshopProductCard,
  FastshopFilterSidebar,
  FastshopBreadcrumb,
  FastshopPagination,
};
