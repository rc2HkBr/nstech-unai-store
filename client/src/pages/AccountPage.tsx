import React from 'react';
import { Link } from 'wouter';
import { FastshopHeader } from '@/components/fastshop';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Package, MapPin, CreditCard, LogOut, ChevronRight } from 'lucide-react';

export default function AccountPage() {
  // Simulação de usuário logado (ou estado vazio)
  const user = {
    name: 'Cliente NSTECH',
    email: 'cliente@exemplo.com',
    orders: [
      {
        id: '#12345',
        date: '20/02/2026',
        total: 12599.10,
        status: 'Processando',
        items: ['iPhone 17 Pro Max']
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[var(--fastshop-white)]">
      <FastshopHeader />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#45D13E] mb-8">Minha Conta</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar de Navegação */}
          <div className="lg:col-span-1">
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-4 space-y-2">
                <Button variant="ghost" className="w-full justify-start text-gray-700 font-medium bg-gray-100">
                  <User className="w-5 h-5 mr-3 text-[var(--fastshop-primary)]" />
                  Visão Geral
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-[var(--fastshop-primary)] hover:bg-gray-50">
                  <Package className="w-5 h-5 mr-3" />
                  Meus Pedidos
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-[var(--fastshop-primary)] hover:bg-gray-50">
                  <MapPin className="w-5 h-5 mr-3" />
                  Endereços
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-[var(--fastshop-primary)] hover:bg-gray-50">
                  <CreditCard className="w-5 h-5 mr-3" />
                  Cartões
                </Button>
                <div className="pt-4 border-t border-gray-100 mt-4">
                  <Button variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700">
                    <LogOut className="w-5 h-5 mr-3" />
                    Sair
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Conteúdo Principal */}
          <div className="lg:col-span-3 space-y-6">
            {/* Boas vindas */}
            <Card className="bg-gradient-to-r from-[var(--fastshop-primary)] to-orange-400 text-white border-none shadow-md">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-2">Olá, {user.name}!</h2>
                <p className="opacity-90">Bem-vindo à sua área do cliente. Acompanhe seus pedidos e gerencie seus dados.</p>
              </CardContent>
            </Card>

            {/* Últimos Pedidos */}
            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-bold text-gray-900">Últimos Pedidos</CardTitle>
                <Link href="/account/orders" className="text-sm text-[var(--fastshop-primary)] hover:underline">
                  Ver todos
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {user.orders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:border-[var(--fastshop-primary)] transition-colors cursor-pointer group">
                      <div>
                        <p className="font-bold text-gray-900">Pedido {order.id}</p>
                        <p className="text-sm text-gray-500">{order.date} • {order.items.join(', ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[var(--fastshop-primary)]">R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        <p className="text-sm text-yellow-600 font-medium">{order.status}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[var(--fastshop-primary)]" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Dados Pessoais Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900">Dados Pessoais</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-medium">{user.name}</p>
                  <p className="text-gray-500">{user.email}</p>
                  <Button variant="link" className="text-[var(--fastshop-primary)] p-0 h-auto mt-2">
                    Editar dados
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900">Endereço Principal</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">Rua Principal, 123</p>
                  <p className="text-gray-500">Centro, Unaí - MG</p>
                  <Button variant="link" className="text-[var(--fastshop-primary)] p-0 h-auto mt-2">
                    Gerenciar endereços
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
