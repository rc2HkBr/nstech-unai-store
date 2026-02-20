import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Package, 
  DollarSign, 
  CreditCard, 
  QrCode, 
  Truck, 
  Calendar,
  CheckCircle,
  Clock,
  Copy,
  MessageCircle,
  Store,
  Car
} from 'lucide-react';
import { toast } from 'sonner';

interface Order {
  id: string;
  externalId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCPF: string;
  customerAddress: string;
  customerCEP: string;
  totalAmount: number;
  paymentMethod: 'pix' | 'cartao';
  installments?: number;
  status: 'paid' | 'pending' | 'processing' | 'delivered';
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    image?: string;
  }>;
  createdAt: string;
  pixCode?: string;
  deliveryType?: 'standard' | 'express' | 'pickup';
  deliveryInstructions?: string;
}

interface OrderDetailsModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmPayment?: (orderId: string) => void;
}

export default function OrderDetailsModal({ order, isOpen, onClose, onConfirmPayment }: OrderDetailsModalProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  if (!order) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Texto copiado para área de transferência!');
  };

  const sendWhatsAppMessage = () => {
    const message = encodeURIComponent(
      `🎉 *PEDIDO CONFIRMADO!*\n\n` +
      `*Pedido:* ${order.externalId}\n` +
      `*Cliente:* ${order.customerName}\n` +
      `*Telefone:* ${order.customerPhone}\n` +
      `*Email:* ${order.customerEmail}\n` +
      `*CPF:* ${order.customerCPF}\n` +
      `*Endereço:* ${order.customerAddress}, CEP: ${order.customerCEP}\n\n` +
      `*PRODUTOS:*\n${order.items.map(item => 
        `• ${item.productName} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}`
      ).join("\n")}\n\n` +
      `*TOTAL:* R$ ${order.totalAmount.toFixed(2)}\n` +
      `*PAGAMENTO:* ${order.paymentMethod === 'pix' ? 'PIX' : 'Cartão'} ${order.installments ? `(${order.installments}x)` : ''}\n` +
      `*ENTREGA:* ${order.deliveryType === 'express' ? 'Expressa' : order.deliveryType === 'pickup' ? 'Retirada na Loja' : 'Padrão'}\n` +
      `${order.deliveryInstructions ? `*Instruções:* ${order.deliveryInstructions}\n` : ''}\n` +
      `*STATUS:* ✅ Pago\n\n` +
      `📱 *WhatsApp:* (38) 99803-0547\n` +
      `⏰ *Horário:* Segunda a Domingo, 8h às 22h`
    );

    window.open(`https://wa.me/${order.customerPhone.replace(/\D/g, '')}?text=${message}`, "_blank");
  };

  const handleConfirmPayment = async () => {
    setIsConfirming(true);
    try {
      if (onConfirmPayment) {
        await onConfirmPayment(order.id);
      }
      
      // Send WhatsApp message
      sendWhatsAppMessage();
      
      toast.success('Pagamento confirmado e notificação enviada via WhatsApp!');
      onClose();
    } catch (error) {
      toast.error('Erro ao confirmar pagamento');
    } finally {
      setIsConfirming(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Pago';
      case 'pending': return 'Pendente';
      case 'processing': return 'Processando';
      case 'delivered': return 'Entregue';
      default: return 'Desconhecido';
    }
  };

  const getDeliveryText = (type?: string) => {
    switch (type) {
      case 'express': return '🚀 Entrega Expressa (24h)';
      case 'pickup': return '🏪 Retirada na Loja';
      case 'standard': return '🚚 Entrega Padrão';
      default: return '🚚 Entrega Padrão';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-600" />
            Detalhes do Pedido #{order.externalId}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 p-6">
          {/* Status and Date */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Badge className={`${getStatusColor(order.status)} text-sm font-medium`}>
                {getStatusText(order.status)}
              </Badge>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{new Date(order.createdAt).toLocaleDateString('pt-BR')}</span>
                <Clock className="w-4 h-4 ml-2" />
                <span>{new Date(order.createdAt).toLocaleTimeString('pt-BR')}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyToClipboard(order.externalId)}
                className="flex items-center gap-1"
              >
                <Copy className="w-4 h-4" />
                Copiar ID
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyToClipboard(`https://wa.me/${order.customerPhone.replace(/\D/g, '')}`)}
                className="flex items-center gap-1 bg-green-50 text-green-700 border-green-200"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </div>
          </div>

          {/* Customer Information */}
          <Card className="border border-gray-200">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Informações do Cliente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Nome</p>
                    <p className="font-medium text-gray-900">{order.customerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Telefone</p>
                    <p className="font-medium text-gray-900">{order.customerPhone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium text-gray-900">{order.customerEmail}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 text-gray-500 font-bold text-xs flex items-center justify-center">CPF</div>
                  <div>
                    <p className="text-sm text-gray-600">CPF</p>
                    <p className="font-medium text-gray-900">{order.customerCPF}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Endereço</p>
                  <p className="font-medium text-gray-900">{order.customerAddress}</p>
                  <p className="text-sm text-gray-600">CEP: {order.customerCEP}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Products */}
          <Card className="border border-gray-200">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                Produtos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Package className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{item.productName}</h4>
                    <p className="text-sm text-gray-600">Quantidade: {item.quantity}</p>
                    <p className="text-sm font-medium text-gray-900">R$ {item.price.toFixed(2)} cada</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">R$ {(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card className="border border-gray-200">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Pagamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {order.paymentMethod === 'pix' ? (
                    <QrCode className="w-5 h-5 text-green-600" />
                  ) : (
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  )}
                  <div>
                    <p className="text-sm text-gray-600">Método</p>
                    <p className="font-medium text-gray-900">
                      {order.paymentMethod === 'pix' ? 'PIX' : 'Cartão de Crédito'}
                      {order.installments && ` (${order.installments}x)`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-gray-900">R$ {order.totalAmount.toFixed(2)}</p>
                </div>
              </div>

              {order.paymentMethod === 'pix' && order.pixCode && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-green-800">Código PIX</h5>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(order.pixCode!)}
                      className="border-green-300 text-green-700"
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copiar
                    </Button>
                  </div>
                  <p className="text-xs font-mono text-green-700 bg-white p-3 rounded border break-all">
                    {order.pixCode}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card className="border border-gray-200">
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600" />
                Entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center gap-3">
                {order.deliveryType === 'express' ? (
                  <div className="text-2xl">🚀</div>
                ) : order.deliveryType === 'pickup' ? (
                  <Store className="w-6 h-6 text-purple-600" />
                ) : (
                  <Truck className="w-6 h-6 text-blue-600" />
                )}
                <div>
                  <p className="text-sm text-gray-600">Tipo de Entrega</p>
                  <p className="font-medium text-gray-900">{getDeliveryText(order.deliveryType)}</p>
                </div>
              </div>

              {order.deliveryInstructions && (
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Instruções:</strong> {order.deliveryInstructions}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            {order.status === 'processing' && order.paymentMethod === 'pix' && (
              <Button
                onClick={handleConfirmPayment}
                disabled={isConfirming}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                {isConfirming ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Confirmando...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Confirmar Pagamento PIX
                  </>
                )}
              </Button>
            )}
            
            <Button
              variant="outline"
              onClick={() => copyToClipboard(order.externalId)}
              className="flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              Copiar ID do Pedido
            </Button>
            
            <Button
              variant="outline"
              onClick={sendWhatsAppMessage}
              className="flex items-center gap-2 bg-green-50 text-green-700 border-green-200"
            >
              <MessageCircle className="w-4 h-4" />
              Enviar WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}