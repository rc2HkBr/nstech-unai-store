import React from 'react';
import { Truck } from 'lucide-react';

interface ReadyDeliveryStickerProps {
  className?: string;
}

export function ReadyDeliverySticker({ className = '' }: ReadyDeliveryStickerProps) {
  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-green-400 to-green-500 text-white shadow-md animate-pulse ${className}`}>
      <Truck className="w-3 h-3" />
      <span>PRONTA ENTREGA</span>
    </div>
  );
}

export function ReadyDeliveryBanner({ className = '' }: ReadyDeliveryStickerProps) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-green-400 via-green-500 to-green-600 text-white shadow-lg ${className}`}>
      <Truck className="w-4 h-4" />
      <span>PRONTA ENTREGA</span>
      <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
    </div>
  );
}

export function ReadyDeliveryBadge({ className = '' }: ReadyDeliveryStickerProps) {
  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-300 ${className}`}>
      <Truck className="w-3 h-3 text-green-600" />
      <span>Pronta Entrega</span>
    </div>
  );
}