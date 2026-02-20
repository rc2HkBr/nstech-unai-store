import React, { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Upload, RefreshCw, Download } from 'lucide-react';

const WhatsAppImportManager: React.FC = () => {
  const [isImporting, setIsImporting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [importResult, setImportResult] = useState<any>(null);

  // Queries
  const { data: whatsAppProducts, isLoading: isLoadingWhatsApp } = trpc.whatsapp.getWhatsAppProducts.useQuery();
  const importCatalog = trpc.whatsapp.importCatalog.useMutation();
  const syncProducts = trpc.whatsapp.syncProducts.useMutation();

  // Função para importar catálogo
  const handleImportCatalog = async () => {
    if (!jsonInput.trim()) {
      toast.error('Por favor, insira os dados do catálogo em JSON');
      return;
    }

    try {
      setIsImporting(true);
      const catalogData = JSON.parse(jsonInput);
      
      const result = await importCatalog.mutateAsync(catalogData);
      setImportResult(result);
      toast.success(`Catálogo importado com sucesso! ${result.importedCategories} categorias e ${result.importedProducts} produtos.`);
      
    } catch (error) {
      console.error('Erro ao importar catálogo:', error);
      toast.error('Erro ao importar catálogo. Verifique o formato JSON.');
    } finally {
      setIsImporting(false);
    }
  };

  // Função para sincronizar produtos (atualizar preços e estoque)
  const handleSyncProducts = async () => {
    if (!whatsAppProducts?.products) {
      toast.error('Nenhum produto disponível para sincronização');
      return;
    }

    try {
      setIsSyncing(true);
      
      // Simular sincronização de preços e estoque
      const productsToSync = whatsAppProducts.products.map((product: any, index: number) => ({
        id: index + 1, // ID simulado - em produção, usar ID real do banco
        price: product.price,
        stock: product.stock,
      }));

      const result = await syncProducts.mutateAsync({ products: productsToSync });
      toast.success(`${result.updatedProducts} produtos sincronizados com sucesso!`);
      
    } catch (error) {
      console.error('Erro ao sincronizar produtos:', error);
      toast.error('Erro ao sincronizar produtos');
    } finally {
      setIsSyncing(false);
    }
  };

  // Função para exportar modelo JSON
  const handleExportTemplate = () => {
    const template = {
      categories: [
        {
          name: "iPhone",
          slug: "iphone",
          description: "Todos os modelos iPhone"
        }
      ],
      products: [
        {
          name: "iPhone 17 Pro Max 512GB Laranja-Cósmico",
          price: 12599.10,
          originalPrice: 13999.00,
          description: "iPhone 17 Pro Max com 512GB de armazenamento",
          category: "iphone",
          brand: "Apple",
          stock: 5,
          images: ["https://example.com/image1.jpg"],
          specifications: {
            "Tela": "6.9\"",
            "Armazenamento": "512GB",
            "Câmera": "48MP"
          }
        }
      ]
    };

    const dataStr = JSON.stringify(template, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'catalogo-modelo.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Gerenciamento de Catálogo WhatsApp
        </h1>
        <p className="text-gray-600">
          Importe e sincronize produtos do seu catálogo WhatsApp
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Importação de Catálogo */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Importar Catálogo
            </CardTitle>
            <CardDescription>
              Importe produtos e categorias do WhatsApp Business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="json-input">Dados do Catálogo (JSON)</Label>
              <Textarea
                id="json-input"
                placeholder="Cole aqui os dados do catálogo em formato JSON..."
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                rows={10}
                className="font-mono text-sm"
              />
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={handleImportCatalog}
                disabled={isImporting}
                className="flex-1"
              >
                {isImporting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Importando...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Importar Catálogo
                  </>
                )}
              </Button>
              
              <Button
                onClick={handleExportTemplate}
                variant="outline"
              >
                <Download className="w-4 h-4 mr-2" />
                Baixar Modelo
              </Button>
            </div>

            {importResult && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-2">Importação Concluída</h4>
                <p className="text-green-700">
                  {importResult.importedCategories} categorias e {importResult.importedProducts} produtos importados com sucesso!
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sincronização de Produtos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5" />
              Sincronizar Produtos
            </CardTitle>
            <CardDescription>
              Atualize preços e estoque dos produtos existentes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Informações</h4>
              <p className="text-blue-700 text-sm mb-2">
                Esta função atualiza os preços e estoque dos produtos já cadastrados no sistema.
              </p>
              <p className="text-blue-700 text-sm">
                Útil para manter os dados sincronizados com seu catálogo WhatsApp.
              </p>
            </div>

            {whatsAppProducts && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Catálogo Atual</h4>
                <p className="text-gray-700 text-sm">
                  {whatsAppProducts.products?.length || 0} produtos disponíveis para sincronização
                </p>
              </div>
            )}

            <Button
              onClick={handleSyncProducts}
              disabled={isSyncing || isLoadingWhatsApp}
              className="w-full"
            >
              {isSyncing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sincronizando...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Sincronizar Produtos
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Visualização do Catálogo */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Visualização do Catálogo</CardTitle>
          <CardDescription>
            Prévia dos produtos disponíveis no catálogo WhatsApp
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoadingWhatsApp ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : whatsAppProducts?.products && whatsAppProducts.products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {whatsAppProducts.products.slice(0, 6).map((product: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">{product.name}</h4>
                  <p className="text-orange-600 font-bold text-lg mb-1">
                    R$ {product.price.toFixed(2)}
                  </p>
                  {product.originalPrice && (
                    <p className="text-gray-500 text-sm line-through">
                      R$ {product.originalPrice.toFixed(2)}
                    </p>
                  )}
                  <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Estoque: {product.stock}</span>
                    <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {product.brand}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhum produto disponível no momento</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default WhatsAppImportManager;