import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCart } from "@/hooks/useCart";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { 
  ChevronLeft, 
  Loader2, 
  CreditCard, 
  QrCode, 
  ShoppingCart,
  Smartphone, 
  Truck, 
  Shield, 
  Star,
  Copy,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  User,
  Package,
  Clock
} from "lucide-react";

export default function Checkout() {
  const [, navigate] = useLocation();
  const { cart, total, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [pixCode, setPixCode] = useState("");
  const [pixQrCode, setPixQrCode] = useState("");
  const [paymentStep, setPaymentStep] = useState<'form' | 'processing' | 'pix' | 'success'>('form');
  const createOrderMutation = trpc.orders.create.useMutation();
  const generatePixMutation = trpc.payment.generatePix.useMutation();

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerCPF: "",
    customerAddress: "",
    customerNumber: "",
    customerComplement: "",
    customerNeighborhood: "",
    customerCity: "",
    customerState: "",
    customerCEP: "",
    paymentMethod: "pix",
    installments: 1,
    acceptTerms: false,
    deliveryType: "standard", // standard, express
    deliveryInstructions: "",
  });

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h1 className="text-2xl font-bold text-foreground mb-4">Carrinho vazio</h1>
          <p className="text-muted-foreground mb-6">
            Adicione produtos ao carrinho antes de prosseguir com a compra
          </p>
          <Button onClick={() => navigate("/shop")} className="btn-primary">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Voltar para Loja
          </Button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value 
    }));
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode);
    toast.success("Código PIX copiado!");
  };

  const generatePixPayment = async (orderId: string, value: number) => {
    try {
      // Gerar PIX via backend (seguro)
      const result = await generatePixMutation.mutateAsync({
        orderId,
        amount: value,
        customerName: formData.customerName,
        customerCPF: formData.customerCPF
      });
      
      setPixCode(result.pixCode);
      setPixQrCode(result.qrCode);
      return { code: result.pixCode, qrCode: result.qrCode };
    } catch (error) {
      console.error("Erro ao gerar PIX:", error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.acceptTerms) {
      toast.error("Você precisa aceitar os termos e condições");
      return;
    }

    setIsLoading(true);
    setPaymentStep('processing');

    try {
      // Validar formulário
      const requiredFields = [
        'customerName', 'customerEmail', 'customerPhone', 'customerCPF', 
        'customerAddress', 'customerNumber', 'customerNeighborhood', 
        'customerCity', 'customerState', 'customerCEP'
      ];
      
      for (const field of requiredFields) {
        if (!formData[field as keyof typeof formData]) {
          toast.error(`Preencha o campo ${field.replace('customer', '').toLowerCase()}`);
          setPaymentStep('form');
          setIsLoading(false);
          return;
        }
      }

      // Gerar ID externo único
      const externalId = `NST-${Date.now()}`;

      // Criar pedido
      const order = await createOrderMutation.mutateAsync({
        externalId,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        customerAddress: `${formData.customerAddress}, ${formData.customerNumber}${formData.customerComplement ? ', ' + formData.customerComplement : ''} - ${formData.customerNeighborhood}, ${formData.customerCity} - ${formData.customerState}`,
        customerCEP: formData.customerCEP,
        totalAmount: total.toFixed(2),
        paymentMethod: formData.paymentMethod,
        installments: parseInt(formData.installments.toString()),
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price.toFixed(2),
        })),
      });

      if (formData.paymentMethod === 'pix') {
        // Gerar PIX
        const pixData = await generatePixPayment(externalId, total);
        setPaymentStep('pix');
        
        // Enviar notificação para o dono via WhatsApp
        const message = encodeURIComponent(
          `🎉 *NOVO PEDIDO RECEBIDO!*\n\n` +
          `*Pedido:* ${externalId}\n` +
          `*Cliente:* ${formData.customerName}\n` +
          `*CPF:* ${formData.customerCPF}\n` +
          `*Telefone:* ${formData.customerPhone}\n` +
          `*Email:* ${formData.customerEmail}\n` +
          `*Endereço:* ${formData.customerAddress}, ${formData.customerNumber} - ${formData.customerNeighborhood}, ${formData.customerCity} - ${formData.customerState}\n` +
          `*CEP:* ${formData.customerCEP}\n\n` +
          `*Produtos:*\n${cart.map(item => `• ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}`).join("\n")}\n\n` +
          `*Total:* R$ ${total.toFixed(2)}\n` +
          `*Pagamento:* PIX\n` +
          `*Tipo Entrega:* ${formData.deliveryType === 'express' ? 'Expressa' : 'Padrão'}\n\n` +
          `*PIX Code:* ${pixData.code}`
        );

        // Abrir WhatsApp para confirmação manual
        setTimeout(() => {
          window.open(`https://wa.me/5538998030547?text=${message}`, "_blank");
        }, 2000);
      } else {
        // Para cartão, apenas notificar
        const message = encodeURIComponent(
          `🎉 *NOVO PEDIDO CARTÃO - AGUARDANDO APROVAÇÃO!*\n\n` +
          `*Pedido:* ${externalId}\n` +
          `*Cliente:* ${formData.customerName}\n` +
          `*Valor:* R$ ${total.toFixed(2)}\n` +
          `*Parcelas:* ${formData.installments}x\n\n` +
          `⚠️ *VERIFICAR PAGAMENTO MANUALMENTE*`
        );

        window.open(`https://wa.me/5538998030547?text=${message}`, "_blank");
        setPaymentStep('success');
      }

      // Limpar carrinho após 5 segundos
      setTimeout(() => {
        clearCart();
        navigate("/order-confirmation");
      }, 5000);

    } catch (error) {
      console.error("Erro ao processar pedido:", error);
      toast.error("Erro ao processar pedido. Tente novamente.");
      setPaymentStep('form');
    } finally {
      setIsLoading(false);
    }
  };

  const formatCEP = (value: string) => {
    return value.replace(/\D/g, "").replace(/(\d{5})(\d)/, "$1-$2").replace(/(-\d{3})\d+?$/, "$1");
  };

  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1");
  };

  if (paymentStep === 'pix') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <QrCode className="w-6 h-6" />
                Pagamento via PIX
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Escaneie o QR Code ou copie o código</p>
                <p className="text-lg font-semibold text-foreground">R$ {total.toFixed(2)}</p>
              </div>

              {pixQrCode && (
                <div className="flex justify-center">
                  <img 
                    src={pixQrCode} 
                    alt="QR Code PIX" 
                    className="w-48 h-48 border border-border rounded-lg"
                  />
                </div>
              )}

              <div className="space-y-3">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2">Código PIX:</p>
                  <p className="text-xs font-mono break-all text-foreground">{pixCode}</p>
                </div>
                
                <Button 
                  onClick={copyPixCode} 
                  variant="outline" 
                  className="w-full"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copiar Código
                </Button>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-yellow-800">
                  <AlertCircle className="w-4 h-4" />
                  <p className="text-sm font-medium">Importante</p>
                </div>
                <p className="text-sm text-yellow-700 mt-2">
                  O pagamento será confirmado automaticamente. Você receberá uma notificação via WhatsApp.
                </p>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={() => navigate("/order-confirmation")} 
                  className="w-full"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Já realizei o pagamento
                </Button>
                
                <Button 
                  onClick={() => setPaymentStep('form')} 
                  variant="outline" 
                  className="w-full"
                >
                  Voltar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (paymentStep === 'processing') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-accent" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Processando seu pedido...</h2>
          <p className="text-muted-foreground">Aguarde um momento</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-4">
        <div className="container">
          <button
            onClick={() => navigate("/cart")}
            className="flex items-center gap-2 text-accent hover:text-accent/80 mb-4"
          >
            <ChevronLeft className="w-5 h-5" />
            Voltar para carrinho
          </button>
          <h1 className="text-4xl font-bold text-foreground">Finalizar Compra</h1>
          <p className="text-muted-foreground mt-2">Preencha seus dados para concluir o pedido</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Dados Pessoais */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Dados Pessoais
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="customerName">Nome Completo *</Label>
                      <Input
                        id="customerName"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleInputChange}
                        required
                        placeholder="João Silva"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="customerCPF">CPF *</Label>
                      <Input
                        id="customerCPF"
                        name="customerCPF"
                        value={formData.customerCPF}
                        onChange={(e) => setFormData(prev => ({ ...prev, customerCPF: formatCPF(e.target.value) }))}
                        required
                        placeholder="000.000.000-00"
                        maxLength={14}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="customerEmail">Email *</Label>
                      <Input
                        id="customerEmail"
                        name="customerEmail"
                        type="email"
                        value={formData.customerEmail}
                        onChange={handleInputChange}
                        required
                        placeholder="joao@email.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="customerPhone">Telefone/WhatsApp *</Label>
                      <Input
                        id="customerPhone"
                        name="customerPhone"
                        value={formData.customerPhone}
                        onChange={(e) => setFormData(prev => ({ ...prev, customerPhone: formatPhone(e.target.value) }))}
                        required
                        placeholder="(38) 99999-9999"
                        maxLength={15}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Endereço de Entrega */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Endereço de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="customerCEP">CEP *</Label>
                      <Input
                        id="customerCEP"
                        name="customerCEP"
                        value={formData.customerCEP}
                        onChange={(e) => setFormData(prev => ({ ...prev, customerCEP: formatCEP(e.target.value) }))}
                        required
                        placeholder="38610-000"
                        maxLength={9}
                      />
                    </div>
                    
                    <div className="col-span-2">
                      <Label htmlFor="customerAddress">Endereço *</Label>
                      <Input
                        id="customerAddress"
                        name="customerAddress"
                        value={formData.customerAddress}
                        onChange={handleInputChange}
                        required
                        placeholder="Rua das Flores"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="customerNumber">Número *</Label>
                      <Input
                        id="customerNumber"
                        name="customerNumber"
                        value={formData.customerNumber}
                        onChange={handleInputChange}
                        required
                        placeholder="123"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="customerComplement">Complemento</Label>
                      <Input
                        id="customerComplement"
                        name="customerComplement"
                        value={formData.customerComplement}
                        onChange={handleInputChange}
                        placeholder="Apto 456"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="customerNeighborhood">Bairro *</Label>
                      <Input
                        id="customerNeighborhood"
                        name="customerNeighborhood"
                        value={formData.customerNeighborhood}
                        onChange={handleInputChange}
                        required
                        placeholder="Centro"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="customerCity">Cidade *</Label>
                      <Input
                        id="customerCity"
                        name="customerCity"
                        value={formData.customerCity}
                        onChange={handleInputChange}
                        required
                        placeholder="Unaí"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="customerState">Estado *</Label>
                      <Select name="customerState" value={formData.customerState} onValueChange={(value) => setFormData(prev => ({ ...prev, customerState: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MG">Minas Gerais</SelectItem>
                          <SelectItem value="SP">São Paulo</SelectItem>
                          <SelectItem value="RJ">Rio de Janeiro</SelectItem>
                          <SelectItem value="ES">Espírito Santo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="deliveryInstructions">Instruções de Entrega (opcional)</Label>
                    <Textarea
                      id="deliveryInstructions"
                      name="deliveryInstructions"
                      value={formData.deliveryInstructions}
                      onChange={handleInputChange}
                      placeholder="Deixar com o porteiro, tocar interfone, etc."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Forma de Pagamento */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Forma de Pagamento
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div 
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        formData.paymentMethod === "pix" 
                          ? "border-accent bg-accent/5" 
                          : "border-border hover:border-accent/50"
                      }`}
                      onClick={() => setFormData(prev => ({ ...prev, paymentMethod: "pix" }))}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <QrCode className="w-5 h-5 text-accent" />
                          <div>
                            <p className="font-semibold text-foreground">PIX</p>
                            <p className="text-sm text-muted-foreground">Pagamento instantâneo</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Recomendado
                        </Badge>
                      </div>
                    </div>

                    <div 
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        formData.paymentMethod === "cartao" 
                          ? "border-accent bg-accent/5" 
                          : "border-border hover:border-accent/50"
                      }`}
                      onClick={() => setFormData(prev => ({ ...prev, paymentMethod: "cartao" }))}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-accent" />
                          <div>
                            <p className="font-semibold text-foreground">Cartão de Crédito</p>
                            <p className="text-sm text-muted-foreground">Parcelamento em até 12x</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-blue-100 text-blue-800">
                          <Clock className="w-3 h-3 mr-1" />
                          Aprovação manual
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {formData.paymentMethod === "cartao" && (
                    <div className="space-y-4 p-4 bg-muted rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="installments">Número de Parcelas</Label>
                          <Select name="installments" value={formData.installments.toString()} onValueChange={(value) => setFormData(prev => ({ ...prev, installments: parseInt(value) }))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[1, 2, 3, 4, 6, 8, 10, 12].map(n => (
                                <SelectItem key={n} value={n.toString()}>
                                  {n}x de R$ {(total / n).toFixed(2)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="flex items-end">
                          <div className="text-sm">
                            <p className="text-muted-foreground">Total parcelado:</p>
                            <p className="font-semibold text-foreground">R$ {total.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-yellow-800">
                          <AlertCircle className="w-4 h-4" />
                          <p className="text-sm font-medium">Importante</p>
                        </div>
                        <p className="text-sm text-yellow-700 mt-2">
                          O pagamento com cartão será verificado manualmente. Você receberá uma confirmação via WhatsApp.
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Termos e Condições */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Termos e Condições
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="acceptTerms"
                      checked={formData.acceptTerms}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, acceptTerms: checked as boolean }))}
                    />
                    <div className="space-y-2">
                      <Label htmlFor="acceptTerms" className="text-sm">
                        Declaro que li e aceito os termos e condições de compra
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Ao confirmar a compra, você concorda com nossos termos de serviço, política de privacidade e condições de entrega.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                disabled={isLoading || !formData.acceptTerms}
                className="w-full btn-primary py-6 text-lg flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Finalizar Pedido
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Resumo */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Resumo do Pedido
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{item.name}</p>
                          <p className="text-muted-foreground">Quantidade: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-foreground">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground font-semibold">R$ {total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Frete</span>
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        <Truck className="w-3 h-3 mr-1" />
                        Grátis
                      </Badge>
                    </div>
                    {formData.paymentMethod === 'cartao' && formData.installments > 1 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Parcelamento</span>
                        <span className="text-foreground font-semibold">
                          {formData.installments}x de R$ {(total / formData.installments).toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-bold text-foreground text-lg">Total</span>
                    <span className="text-2xl font-bold text-accent">R$ {total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Informações de Segurança */}
              <Card>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-semibold text-foreground">Compra Segura</p>
                      <p className="text-sm text-muted-foreground">Seus dados estão protegidos</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-semibold text-foreground">Entrega Rápida</p>
                      <p className="text-sm text-muted-foreground">Em até 24h em Unaí</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="font-semibold text-foreground">Suporte</p>
                      <p className="text-sm text-muted-foreground">WhatsApp (38) 99803-0547</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
