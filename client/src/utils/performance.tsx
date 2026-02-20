import React, { lazy, Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

// Lazy loading para componentes pesados
export const LazyProductCard = lazy(() => 
  import('@/components/fastshop').then(module => ({
    default: module.FastshopProductCard
  }))
);

export const LazyFilterSidebar = lazy(() => 
  import('@/components/fastshop').then(module => ({
    default: module.FastshopFilterSidebar
  }))
);

// Skeletons para loading states
export const ProductCardSkeleton: React.FC = () => (
  <div className="fastshop-product-card">
    <Skeleton className="w-full h-48" />
    <div className="p-4 space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-6 w-1/2" />
      <Skeleton className="h-8 w-full" />
    </div>
  </div>
);

export const FilterSidebarSkeleton: React.FC = () => (
  <div className="fastshop-filter-sidebar">
    <div className="space-y-4">
      {[1, 2, 3].map(i => (
        <div key={i}>
          <Skeleton className="h-4 w-1/2 mb-2" />
          {[1, 2, 3].map(j => (
            <div key={j} className="flex items-center space-x-2 mb-2">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

// Image optimization component
export const OptimizedImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
}> = ({ 
  src, 
  alt, 
  className = '', 
  width, 
  height, 
  loading = 'lazy',
  priority = false
}) => {
  // Adicionar parâmetros de otimização de imagem
  const optimizedSrc = `${src}?w=${width || 800}&h=${height || 600}&fit=crop&auto=format,compress&q=80`;
  
  return (
    <img
      src={optimizedSrc}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : loading}
      width={width}
      height={height}
      decoding="async"
    />
  );
};

// Progressive image loading
export const ProgressiveImage: React.FC<{
  src: string;
  placeholder: string;
  alt: string;
  className?: string;
}> = ({ src, placeholder, alt, className = '' }) => {
  const [currentSrc, setCurrentSrc] = React.useState(placeholder);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoading(false);
    };
  }, [src]);

  return (
    <div className={`relative ${className}`}>
      <img
        src={currentSrc}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoading ? 'opacity-50 blur-sm' : 'opacity-100'
        }`}
      />
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
    </div>
  );
};

// Virtual scrolling para listas grandes
export const VirtualizedList: React.FC<{
  items: any[];
  renderItem: (item: any) => React.ReactNode;
  itemHeight: number;
  containerHeight: number;
}> = ({ items, renderItem, itemHeight, containerHeight }) => {
  const [visibleRange, setVisibleRange] = React.useState({ start: 0, end: 20 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    
    const scrollTop = containerRef.current.scrollTop;
    const start = Math.floor(scrollTop / itemHeight);
    const end = start + Math.ceil(containerHeight / itemHeight) + 1;
    
    setVisibleRange({ start: Math.max(0, start - 5), end: Math.min(items.length, end + 5) });
  };

  const visibleItems = items.slice(visibleRange.start, visibleRange.end);
  const totalHeight = items.length * itemHeight;
  const offsetTop = visibleRange.start * itemHeight;

  return (
    <div
      ref={containerRef}
      className="overflow-auto"
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight }}>
        <div style={{ transform: `translateY(${offsetTop}px)` }}>
          {visibleItems.map((item, index) => (
            <div key={item.id || index} style={{ height: itemHeight }}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Cache service para dados
class CacheService {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>();

  set(key: string, data: any, ttl: number = 5 * 60 * 1000) { // 5 minutos padrão
    this.cache.set(key, { data, timestamp: Date.now(), ttl });
  }

  get(key: string): any | null {
    const cached = this.cache.get(key);
    if (!cached) return null;

    const isExpired = Date.now() - cached.timestamp > cached.ttl;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return cached.data;
  }

  clear() {
    this.cache.clear();
  }

  clearExpired() {
    const now = Date.now();
    this.cache.forEach((cached, key) => {
      if (now - cached.timestamp > cached.ttl) {
        this.cache.delete(key);
      }
    });
  }
}

export const cacheService = new CacheService();

// Hook para cache de dados
export const useCache = <T,>(key: string, fetcher: () => Promise<T>, ttl?: number): [T | null, boolean, Error | null] => {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    const loadData = async () => {
      try {
        // Verificar cache primeiro
        const cached = cacheService.get(key);
        if (cached) {
          setData(cached);
          setLoading(false);
          return;
        }

        // Buscar dados se não estiver em cache
        const result = await fetcher();
        setData(result);
        cacheService.set(key, result, ttl);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [key, fetcher, ttl]);

  return [data, loading, error];
};

// Service Worker registration para PWA
export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('ServiceWorker registration successful:', registration);
      return registration;
    } catch (error) {
      console.log('ServiceWorker registration failed:', error);
    }
  }
};

// Performance monitoring
export const measurePerformance = (name: string, fn: () => void) => {
  if (typeof performance !== 'undefined') {
    const start = performance.now();
    fn();
    const end = performance.now();
    console.log(`${name} took ${end - start} milliseconds`);
    
    // Enviar para analytics se disponível
    if (window.gtag) {
      window.gtag('event', 'timing_complete', {
        name: name,
        value: Math.round(end - start),
      });
    }
  } else {
    fn();
  }
};

export default {
  LazyProductCard,
  LazyFilterSidebar,
  ProductCardSkeleton,
  FilterSidebarSkeleton,
  OptimizedImage,
  ProgressiveImage,
  VirtualizedList,
  cacheService,
  useCache,
  registerServiceWorker,
  measurePerformance,
};
