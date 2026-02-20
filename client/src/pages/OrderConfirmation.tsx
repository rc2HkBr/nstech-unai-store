import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, MessageCircle } from "lucide-react";

export default function OrderConfirmation() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12">
      <div className="container max-w-2xl">
        <div className="bg-card rounded-lg border border-border p-12 text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle className="w-20 h-20 text-green-600" />
          </div>

          <h1 className="text-4xl font-bold text-foreground">
            Pedido Recebido com Sucesso!
          </h1>

          <p className="text-lg text-muted-foreground">
            Obrigado por sua compra! Seu pedido foi criado e em breve você receberá mais informações via WhatsApp.
          </p>

          <div className="bg-accent/10 rounded-lg p-6 border border-accent/20 space-y-3 text-left">
            <h2 className="font-bold text-foreground">Próximos Passos:</h2>
            <ul className="space-y-2 text-foreground">
              <li className="flex gap-3">
                <span className="text-accent font-bold">1.</span>
                <span>Você receberá uma mensagem no WhatsApp com os detalhes do pedido</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">2.</span>
                <span>Confirme os dados e escolha a forma de pagamento</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">3.</span>
                <span>Após o pagamento confirmado, seu celular será entregue em até 24h</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">4.</span>
                <span>Você receberá atualizações sobre o status da entrega</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-900 dark:text-blue-100">
              <strong>💡 Dica:</strong> Mantenha seu WhatsApp aberto para receber as mensagens da NSTECH. 
              Se não receber mensagem em 5 minutos, entre em contato diretamente.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <a
              href="https://wa.me/5538998030547"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="btn-primary flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </Button>
            </a>

            <Link href="/shop">
              <a>
                <Button variant="outline">
                  Continuar Comprando
                </Button>
              </a>
            </Link>
          </div>

          <div className="border-t border-border pt-6 text-sm text-muted-foreground">
            <p>
              Horário de atendimento: <strong>8h às 22h</strong> (todos os dias)
            </p>
            <p className="mt-2">
              Localização: <strong>Unaí - MG</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
