import React from 'react';

interface AnalyticsProps {
  googleAnalyticsId?: string;
  facebookPixelId?: string;
  hotjarId?: string;
}

export const Analytics: React.FC<AnalyticsProps> = ({
  googleAnalyticsId,
  facebookPixelId,
  hotjarId,
}) => {
  // Only render analytics scripts if IDs are provided
  if (!googleAnalyticsId && !facebookPixelId && !hotjarId) {
    return null;
  }

  return (
    <>
      {/* Google Analytics 4 */}
      {googleAnalyticsId && googleAnalyticsId !== 'G-XXXXXXXXXX' && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}', {
                  page_path: window.location.pathname,
                  send_page_view: true
                });
              `,
            }}
          />
        </>
      )}

      {/* Facebook Pixel */}
      {facebookPixelId && facebookPixelId !== '1234567890123456' && (
        <>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${facebookPixelId}');
                fbq('track', 'PageView');
              `,
            }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${facebookPixelId}&ev=PageView&noscript=1`}
              alt="Facebook Pixel"
            />
          </noscript>
        </>
      )}

      {/* Hotjar */}
      {hotjarId && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:${hotjarId},hjsv:6};
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
              })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
            `,
          }}
        />
      )}
    </>
  );
};

// Funções de tracking de eventos
export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  // Google Analytics 4
  if (window.gtag) {
    window.gtag('event', eventName, eventParams);
  }

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', eventName, eventParams);
  }

  // Console log para debug
  if (process.env.NODE_ENV === 'development') {
    console.log(`Event tracked: ${eventName}`, eventParams);
  }
};

export const trackProductView = (product: any) => {
  trackEvent('view_item', {
    currency: 'BRL',
    value: product.price,
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price,
      quantity: 1,
    }]
  });
};

export const trackAddToCart = (product: any, quantity: number = 1) => {
  trackEvent('add_to_cart', {
    currency: 'BRL',
    value: product.price * quantity,
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price,
      quantity: quantity,
    }]
  });
};

export const trackPurchase = (order: any) => {
  trackEvent('purchase', {
    transaction_id: order.id,
    value: order.totalAmount,
    currency: 'BRL',
    items: order.items?.map((item: any) => ({
      item_id: item.productId,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity,
    }))
  });
};

export const trackSearch = (searchTerm: string, resultsCount?: number) => {
  trackEvent('search', {
    search_term: searchTerm,
    results_count: resultsCount,
  });
};

export const trackContact = (method: string) => {
  trackEvent('contact', {
    method: method,
  });
};

// Extensão do Window para tipos globais
declare global {
  interface Window {
    gtag: any;
    fbq: any;
    dataLayer: any[];
  }
}

export default Analytics;