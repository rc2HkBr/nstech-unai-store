import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";

// Schema para geração de PIX
const PixGenerationSchema = z.object({
  orderId: z.string(),
  amount: z.number(),
  customerName: z.string(),
  customerCPF: z.string().optional(),
});

export const paymentRouter = router({
  // Gerar PIX
  generatePix: publicProcedure
    .input(PixGenerationSchema)
    .mutation(async ({ input }) => {
      try {
        // Aqui seria a integração real com a API da Aurenpay ou outro gateway
        // Como solicitado, a lógica está agora no backend para maior segurança
        
        // Simulação de geração de PIX (mas agora controlada pelo servidor)
        const timestamp = Date.now();
        const amountStr = input.amount.toFixed(2);
        
        // Em uma implementação real, faríamos uma chamada HTTP para a API do banco/gateway
        // const response = await fetch('https://api.aurenpay.com/v1/pix', { ... });
        
        // Gerando o código PIX Copia e Cola (simulado)
        const pixCode = `00020126580014BR.GOV.BCB.PIX0126pedido-${input.orderId}5204000053039865404${amountStr}5802BR5925NSTECH UNAI - CELULARES6009UNAI-MG62070503***6304${timestamp}`;
        
        // O QR Code geralmente é gerado a partir do código PIX
        // Aqui retornamos uma imagem base64 simulada, mas em produção seria gerada
        // biblioteca 'qrcode' ou retornada pela API do gateway
        const qrCode = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
        
        return {
          success: true,
          pixCode,
          qrCode,
          expiresAt: new Date(timestamp + 30 * 60 * 1000).toISOString(), // 30 minutos de validade
        };
      } catch (error) {
        console.error("Erro ao gerar PIX:", error);
        throw new Error("Falha ao processar pagamento PIX");
      }
    }),
});
