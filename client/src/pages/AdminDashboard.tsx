import React, { useState, useEffect } from 'react';
import { Link, Route, Switch } from 'wouter';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  CreditCard, 
  BarChart3, 
  Settings,
  LogOut,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  PackageCheck,
  UserCheck,
  AlertTriangle,
  Smartphone,
  Truck,
  Plus,
  Edit,
  Trash2,
  Upload,
  Eye,
  Search,
  Filter,
  Download,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Image as ImageIcon,
  QrCode,
  Copy,
  RefreshCw,
  EyeOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { trpc } from '@/lib/trpc';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import OrderDetailsModal from '@/components/OrderDetailsModal';
import '@/styles/admin-theme-enhanced.css';

interface AdminDashboardProps {
  className?: string;
}

// Aurenpay PIX API Integration
const AURENPAY_API = {
  baseUrl: 'https://api.aurenpay.com',
  endpoints: {
    createPix: '/v1/pix/create',
    checkStatus: '/v1/pix/status',
    refund: '/v1/pix/refund'
  }
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ className }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: '',
    stock: '',
    description: '',
    images: [] as string[] // Changed to store image URLs directly
  });
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: ''
  });

  // Queries e Mutations
  const { data: products = [], isLoading: isLoadingProducts, refetch: refetchProducts } = trpc.products.list.useQuery({});
  const { data: dbCategories = [] } = trpc.categories.list.useQuery();
  const { data: siteSettings, refetch: refetchSettings } = trpc.site.getSettings.useQuery();
  
  const createProductMutation = trpc.products.create.useMutation({
    onSuccess: () => {
      toast.success('Produto cadastrado com sucesso!');
      setShowProductModal(false);
      refetchProducts();
      setProductForm({
        name: '',
        price: '',
        originalPrice: '',
        category: '',
        stock: '',
        description: '',
        images: []
      });
      setUploadedImages([]);
    },
    onError: (error) => {
      toast.error(`Erro ao cadastrar produto: ${error.message}`);
    }
  });

  const createCategoryMutation = trpc.categories.create.useMutation({
    onSuccess: () => {
      toast.success('Categoria criada com sucesso!');
      setShowCategoryModal(false);
      setCategoryForm({ name: '', description: '' });
    },
    onError: (error) => {
      toast.error(`Erro ao criar categoria: ${error.message}`);
    }
  });

  const updateSettingsMutation = trpc.site.updateSettings.useMutation({
    onSuccess: () => {
      toast.success('Configurações atualizadas!');
      refetchSettings();
    },
    onError: (error) => {
      toast.error(`Erro ao salvar configurações: ${error.message}`);
    }
  });

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { id: 'products', label: 'Produtos', icon: Package, path: '/admin/products' },
    { id: 'orders', label: 'Pedidos', icon: ShoppingCart, path: '/admin/orders' },
    { id: 'encomendas', label: 'Encomendas', icon: PackageCheck, path: '/admin/encomendas' },
    { id: 'users', label: 'Usuários', icon: Users, path: '/admin/users' },
    { id: 'payments', label: 'Pagamentos', icon: CreditCard, path: '/admin/payments' },
    { id: 'reports', label: 'Relatórios', icon: BarChart3, path: '/admin/reports' },
    { id: 'settings', label: 'Configurações', icon: Settings, path: '/admin/settings' },
  ];

  // Updated categories with company logos
  const categories = [
    { id: 'xiaomi', name: 'Xiaomi', logo: '/api/placeholder/40/40', color: '#FF6900' },
    { id: 'redmi', name: 'Redmi', logo: '/api/placeholder/40/40', color: '#FF6900' },
    { id: 'realme', name: 'Realme', logo: '/api/placeholder/40/40', color: '#FFD700' },
    { id: 'iphone', name: 'iPhone', logo: '/api/placeholder/40/40', color: '#000000' },
    { id: 'acessorios', name: 'Acessórios', logo: '/api/placeholder/40/40', color: '#6B7280' },
  ];

  // Mock data with better structure
  const mockProducts = [
    {
      id: '1',
      name: 'iPhone 17 Pro Max (512GB) Laranja-Cósmico',
      price: 12599.10,
      originalPrice: 13999.00,
      category: 'iphone',
      stock: 5,
      images: [
        '/product-images/iphone17promax-front.svg',
        '/product-images/iphone17promax-back.svg',
        '/product-images/iphone17promax-side.svg',
        '/product-images/iphone17promax-camera.svg'
      ],
      status: 'active',
      description: 'iPhone 17 Pro Max com 512GB de armazenamento e acabamento Laranja-Cósmico exclusivo.',
      specifications: {
        'Tela': '6.7 polegadas OLED',
        'Processador': 'A17 Pro',
        'Memória RAM': '8GB',
        'Armazenamento': '512GB',
        'Câmera Principal': '48MP',
        'Bateria': '4422mAh',
        'Sistema Operacional': 'iOS 17'
      }
    },
    {
      id: '2',
      name: 'Xiaomi 14 Pro (256GB) Preto',
      price: 4299.00,
      originalPrice: 4999.00,
      category: 'xiaomi',
      stock: 12,
      images: [
        '/product-images/iphone17promax-front.svg',
        '/product-images/iphone17promax-back.svg'
      ],
      status: 'active',
      description: 'Xiaomi 14 Pro com câmera profissional Leica e performance excepcional.',
      specifications: {
        'Tela': '6.73 polegadas AMOLED',
        'Processador': 'Snapdragon 8 Gen 3',
        'Memória RAM': '12GB',
        'Armazenamento': '256GB',
        'Câmera Principal': '50MP Leica',
        'Bateria': '4880mAh',
        'Sistema Operacional': 'MIUI 14'
      }
    }
  ];

  const mockOrders = [
    {
      id: '1',
      externalId: 'NST-1700000000001',
      customerName: 'João Silva',
      customerPhone: '(38) 99999-9999',
      customerEmail: 'joao@email.com',
      customerCPF: '123.456.789-00',
      customerAddress: 'Rua das Flores, 123 - Centro',
      customerNeighborhood: 'Centro',
      customerCity: 'Unaí',
      customerState: 'MG',
      customerCEP: '38610-000',
      customerNumber: '123',
      customerComplement: 'Apto 456',
      totalAmount: 8999.00,
      paymentMethod: 'pix' as const,
      status: 'paid' as const,
      deliveryType: 'express' as const,
      deliveryInstructions: 'Deixar com o porteiro',
      items: [
        {
          productId: '1',
          productName: 'iPhone 15 Pro Max 256GB',
          quantity: 1,
          price: 8999.00,
          image: '/api/placeholder/200/200'
        }
      ],
      createdAt: new Date().toISOString(),
      pixCode: '00020126580014BR.GOV.BCB.PIX0126PIX-1700000000001520400005303986540489995802BR5925NSTECH UNAI - CELULARES6009UNAI-MG62070503***6304A1B2'
    },
    {
      id: '2',
      externalId: 'NST-1700000000002',
      customerName: 'Maria Santos',
      customerPhone: '(38) 98888-8888',
      customerEmail: 'maria@email.com',
      customerCPF: '987.654.321-00',
      customerAddress: 'Av. Principal, 456 - Centro',
      customerNeighborhood: 'Centro',
      customerCity: 'Unaí',
      customerState: 'MG',
      customerCEP: '38610-000',
      customerNumber: '456',
      customerComplement: '',
      totalAmount: 4299.00,
      paymentMethod: 'cartao' as const,
      installments: 12,
      status: 'pending' as const,
      deliveryType: 'standard' as const,
      deliveryInstructions: '',
      items: [
        {
          productId: '2',
          productName: 'Samsung Galaxy S24 128GB',
          quantity: 1,
          price: 4299.00,
          image: '/api/placeholder/200/200'
        }
      ],
      createdAt: new Date().toISOString(),
      pixCode: undefined
    },
    {
      id: '3',
      externalId: 'NST-1700000000003',
      customerName: 'Pedro Oliveira',
      customerPhone: '(38) 97777-7777',
      customerEmail: 'pedro@email.com',
      customerCPF: '456.789.123-00',
      customerAddress: 'Rua Central, 789 - Centro',
      customerNeighborhood: 'Centro',
      customerCity: 'Unaí',
      customerState: 'MG',
      customerCEP: '38610-000',
      customerNumber: '789',
      customerComplement: '',
      totalAmount: 3199.00,
      paymentMethod: 'pix' as const,
      status: 'processing' as const,
      deliveryType: 'pickup' as const,
      deliveryInstructions: 'Vou buscar às 14h',
      items: [
        {
          productId: '3',
          productName: 'Xiaomi 14 Pro 256GB',
          quantity: 1,
          price: 3199.00,
          image: '/api/placeholder/200/200'
        }
      ],
      createdAt: new Date().toISOString(),
      pixCode: '00020126580014BR.GOV.BCB.PIX0126PIX-1700000000003520400005303986540431995802BR5925NSTECH UNAI - CELULARES6009UNAI-MG62070503***6304C3D4'
    }
  ];

  const mockUsers = [
    {
      id: '1',
      name: 'João Silva',
      email: 'joao@email.com',
      phone: '(38) 99999-9999',
      cpf: '123.456.789-00',
      address: 'Rua das Flores, 123 - Centro, Unaí - MG',
      createdAt: new Date().toISOString(),
      totalOrders: 5,
      totalSpent: 25000.00,
      status: 'active'
    },
    {
      id: '2',
      name: 'Maria Santos',
      email: 'maria@email.com',
      phone: '(38) 98888-8888',
      cpf: '987.654.321-00',
      address: 'Av. Principal, 456 - Centro, Unaí - MG',
      createdAt: new Date().toISOString(),
      totalOrders: 3,
      totalSpent: 15000.00,
      status: 'active'
    }
  ];

  const mockPayments = [
    {
      id: 'PAY-001',
      orderId: 'ORD-001',
      customerName: 'João Silva',
      amount: 8999.00,
      method: 'pix',
      status: 'paid',
      externalId: 'PIX-1700000000001',
      pixCode: '00020126580014BR.GOV.BCB.PIX0126PIX-1700000000001520400005303986540489995802BR5925NSTECH UNAI - CELULARES6009UNAI-MG62070503***6304A1B2',
      createdAt: new Date().toISOString(),
      paidAt: new Date().toISOString()
    },
    {
      id: 'PAY-002',
      orderId: 'ORD-002',
      customerName: 'Maria Santos',
      amount: 4299.00,
      method: 'cartao',
      installments: 12,
      status: 'pending',
      externalId: 'CARD-1700000000002',
      createdAt: new Date().toISOString()
    },
    {
      id: 'PAY-003',
      orderId: 'ORD-003',
      customerName: 'Pedro Oliveira',
      amount: 3199.00,
      method: 'pix',
      status: 'processing',
      externalId: 'PIX-1700000000003',
      pixCode: '00020126580014BR.GOV.BCB.PIX0126PIX-1700000000003520400005303986540431995802BR5925NSTECH UNAI - CELULARES6009UNAI-MG62070503***6304C3D4',
      createdAt: new Date().toISOString()
    }
  ];

  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const uploadProductImage = trpc.upload.uploadProductImage.useMutation({
    onSuccess: (data) => {
      toast.success('Imagem enviada com sucesso!');
      setUploadedImages(prev => [...prev, data.fileUrl]);
    },
    onError: (error) => {
      toast.error(`Erro ao enviar imagem: ${error.message}`);
    }
  });

  const uploadBannerImage = trpc.upload.uploadProductImage.useMutation({
    onSuccess: (data) => {
      updateSettingsMutation.mutate({ heroBannerUrl: data.fileUrl });
    },
    onError: (error) => {
      toast.error(`Erro ao enviar banner: ${error.message}`);
    }
  });

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      try {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imageData = e.target?.result as string;
          
          uploadProductImage.mutate({
            imageData,
            fileName: file.name,
            mimeType: file.type,
            imageType: 'gallery'
          });
        };
        reader.readAsDataURL(file);
      } catch (error) {
        toast.error(`Erro ao processar imagem ${i + 1}: ${error}`);
      }
    }
    setIsUploading(false);
  };

  const handleBannerUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      uploadBannerImage.mutate({
        imageData,
        fileName: file.name,
        mimeType: file.type,
        imageType: 'banner'
      });
    };
    reader.readAsDataURL(file);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!productForm.category) {
      toast.error('Selecione uma categoria');
      return;
    }

    createProductMutation.mutate({
      name: productForm.name,
      price: productForm.price,
      originalPrice: productForm.originalPrice || undefined,
      stock: parseInt(productForm.stock),
      categoryId: parseInt(productForm.category),
      description: productForm.description,
      images: uploadedImages,
      specifications: {}, // Pode ser expandido futuramente
      featured: false
    });
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name) {
      toast.error('Nome da categoria é obrigatório');
      return;
    }
    createCategoryMutation.mutate({
      name: categoryForm.name,
      description: categoryForm.description || undefined
    });
  };

  const copyPixCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Código PIX copiado!');
  };

  const confirmPayment = (paymentId: string) => {
    toast.success('Pagamento confirmado com sucesso!');
  };

  const handleViewOrder = (order: any) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleConfirmOrderPayment = (orderId: string) => {
    // Update order status
    const updatedOrders = mockOrders.map(order => 
      order.id === orderId ? { ...order, status: 'paid' as const } : order
    );
    
    toast.success('Pagamento confirmado e notificação enviada via WhatsApp!');
    setShowOrderModal(false);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'products': return <ProductsContent />;
      case 'users': return <UsersContent />;
      case 'orders': return <OrdersContent />;
      case 'encomendas': return <EncomendasContent />;
      case 'payments': return <PaymentsContent />;
      case 'reports': return <ReportsContent />;
      case 'settings': return <SettingsContent />;
      default: return <DashboardContent />;
    }
  };

  const DashboardContent = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Sales */}
        <Card className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stats-label">Total de Vendas</p>
              <p className="stats-value">R$ 125.430,00</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="stats-change positive">+12.5% vs mês anterior</span>
              </div>
            </div>
            <div className="stats-icon bg-green-100 text-green-600">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </Card>

        {/* Orders Today */}
        <Card className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stats-label">Pedidos Hoje</p>
              <p className="stats-value">23</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-blue-600 mr-1" />
                <span className="stats-change positive">+5 vs mês anterior</span>
              </div>
            </div>
            <div className="stats-icon bg-blue-100 text-blue-600">
              <PackageCheck className="w-6 h-6" />
            </div>
          </div>
        </Card>

        {/* New Users */}
        <Card className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stats-label">Novos Usuários</p>
              <p className="stats-value">156</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-purple-600 mr-1" />
                <span className="stats-change positive">+23 vs mês anterior</span>
              </div>
            </div>
            <div className="stats-icon bg-purple-100 text-purple-600">
              <UserCheck className="w-6 h-6" />
            </div>
          </div>
        </Card>

        {/* Pending PIX */}
        <Card className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="stats-label">PIX Pendentes</p>
              <p className="stats-value">7</p>
              <div className="flex items-center mt-2">
                <AlertTriangle className="w-4 h-4 text-orange-600 mr-1" />
                <span className="stats-change negative">-2 vs mês anterior</span>
              </div>
            </div>
            <div className="stats-icon bg-orange-100 text-orange-600">
              <QrCode className="w-6 h-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="admin-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="card-title">Pedidos Recentes</CardTitle>
          <Link href="/admin/orders" className="text-sm text-[var(--admin-accent)] hover:text-[var(--admin-accent-dark)] font-medium">
            Ver todos
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{order.externalId}</p>
                    <p className="text-sm text-gray-600">{order.customerName}</p>
                    <p className="text-sm text-gray-500">{order.items[0].productName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">R$ {order.totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  <Badge className={`status-badge ${order.status}`}>
                    {order.status === 'paid' ? 'Pago' : 
                     order.status === 'pending' ? 'Pendente' : 
                     order.status === 'processing' ? 'Processando' : 'Entregue'}
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">
                    {order.paymentMethod === 'pix' ? 'PIX' : 'Cartão'}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleViewOrder(order)}
                    className="mt-2"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* PIX Pending Section */}
      <Card className="admin-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="card-title">PIX - Pagamentos Pendentes</CardTitle>
          <Link href="/admin/payments" className="text-sm text-[var(--admin-accent)] hover:text-[var(--admin-accent-dark)] font-medium">
            Verificar
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockPayments.filter(p => p.status === 'processing').map(payment => (
              <div key={payment.id} className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{payment.id}</p>
                    <p className="text-sm text-gray-600">{payment.customerName}</p>
                    <p className="text-xs text-gray-500">PIX: {payment.externalId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-gray-900">R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  <Button
                    size="sm"
                    onClick={() => copyPixCode(payment.pixCode || '')}
                    className="admin-btn admin-btn-secondary"
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Copiar
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => confirmPayment(payment.id)}
                    className="admin-btn admin-btn-primary"
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Confirmar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const OrdersContent = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Pedidos</h1>
      </div>

      <div className="admin-table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pedido</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Produtos</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Pagamento</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockOrders.map(order => (
              <TableRow key={order.id}>
                <TableCell className="font-medium text-gray-900">{order.externalId}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium text-gray-900">{order.customerName}</p>
                    <p className="text-sm text-gray-600">{order.customerPhone}</p>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">
                  {order.items.map(item => item.productName).join(', ')}
                </TableCell>
                <TableCell className="font-medium text-gray-900">R$ {order.totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                <TableCell className="text-gray-600">
                  {order.paymentMethod === 'pix' ? 'PIX' : 'Cartão'}
                  {order.installments && ` (${order.installments}x)`}
                </TableCell>
                <TableCell>
                  <Badge className={`status-badge ${order.status}`}>
                    {order.status === 'paid' ? 'Pago' : 
                     order.status === 'pending' ? 'Pendente' : 
                     order.status === 'processing' ? 'Processando' : 'Entregue'}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleViewOrder(order)}
                      className="admin-btn admin-btn-secondary"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      className="admin-btn admin-btn-secondary"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );

  const EncomendasContent = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Encomendas</h1>
        <div className="flex gap-2">
          <Button className="admin-btn admin-btn-primary">
            <PackageCheck className="w-4 h-4 mr-2" />
            Nova Encomenda
          </Button>
          <Button variant="outline" className="admin-btn admin-btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Encomendas Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="stats-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="stats-label">Pendentes</p>
                <p className="stats-value">23</p>
                <p className="text-sm text-gray-500">Aguardando fornecedor</p>
              </div>
              <div className="stats-icon bg-yellow-100 text-yellow-600">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="stats-label">Em Trânsito</p>
                <p className="stats-value">12</p>
                <p className="text-sm text-gray-500">A caminho da loja</p>
              </div>
              <div className="stats-icon bg-blue-100 text-blue-600">
                <Truck className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="stats-label">Recebidas Hoje</p>
                <p className="stats-value">8</p>
                <p className="text-sm text-gray-500">Prontas para entrega</p>
              </div>
              <div className="stats-icon bg-green-100 text-green-600">
                <PackageCheck className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="stats-label">Total Mês</p>
                <p className="stats-value">156</p>
                <p className="text-sm text-gray-500">+23% vs mês anterior</p>
              </div>
              <div className="stats-icon bg-purple-100 text-purple-600">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Encomendas Table */}
      <Card className="admin-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">Encomendas Recentes</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="admin-btn admin-btn-secondary">
              <Search className="w-4 h-4 mr-1" />
              Filtrar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="admin-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Produto</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Previsão</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  {
                    id: 'ENC-2024-001',
                    customer: 'João Silva',
                    product: 'iPhone 15 Pro Max 256GB Azul',
                    status: 'pendente',
                    deadline: '15/02/2024',
                    value: 8999.00,
                    priority: 'alta'
                  },
                  {
                    id: 'ENC-2024-002',
                    customer: 'Maria Santos',
                    product: 'Xiaomi 14 Ultra 512GB Preto',
                    status: 'em_transito',
                    deadline: '12/02/2024',
                    value: 4299.00,
                    priority: 'normal'
                  },
                  {
                    id: 'ENC-2024-003',
                    customer: 'Pedro Oliveira',
                    product: 'Realme GT Neo 5 256GB Branco',
                    status: 'recebido',
                    deadline: '10/02/2024',
                    value: 3224.25,
                    priority: 'normal'
                  },
                  {
                    id: 'ENC-2024-004',
                    customer: 'Ana Costa',
                    product: 'Redmi Note 13 Pro 128GB Verde',
                    status: 'pendente',
                    deadline: '18/02/2024',
                    value: 2099.30,
                    priority: 'alta'
                  }
                ].map(encomenda => (
                  <TableRow key={encomenda.id}>
                    <TableCell className="font-medium text-gray-900">{encomenda.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900">{encomenda.customer}</p>
                        <p className="text-sm text-gray-600">WhatsApp: (38) 9XXXX-XXXX</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{encomenda.product}</TableCell>
                    <TableCell>
                      <Badge className={`status-badge ${encomenda.status}`}>
                        {encomenda.status === 'pendente' ? 'Pendente' : 
                         encomenda.status === 'em_transito' ? 'Em Trânsito' : 
                         encomenda.status === 'recebido' ? 'Recebido' : 'Entregue'}
                      </Badge>
                      {encomenda.priority === 'alta' && (
                        <Badge className="ml-2 bg-red-100 text-red-800 text-xs">
                          Prioridade Alta
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {encomenda.deadline}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-gray-900">
                      R$ {encomenda.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" className="admin-btn admin-btn-secondary">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="admin-btn admin-btn-primary">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="admin-btn admin-btn-success">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const ProductsContent = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#45D13E]">Produtos</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={() => setShowCategoryModal(true)} className="admin-btn admin-btn-secondary">
            <Plus className="w-4 h-4 mr-2" />
            Nova Categoria
          </Button>
          <Button onClick={() => setShowProductModal(true)} className="admin-btn admin-btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Novo Produto
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar produtos..."
            className="pl-10 admin-form .form-input"
          />
        </div>
        <Button variant="outline" className="admin-btn admin-btn-secondary">
          <Filter className="w-4 h-4 mr-2" />
          Filtrar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product: any) => (
          <Card key={product.id} className="admin-card">
            <CardContent className="p-4">
              <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
                <img
                  src={product.images?.[0] || '/placeholder.png'}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-bold text-gray-900">R$ {parseFloat(product.price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                <Badge className="status-badge delivered">{product.stock} em estoque</Badge>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 admin-btn admin-btn-secondary">
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button size="sm" variant="outline" className="admin-btn admin-btn-danger">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showCategoryModal} onOpenChange={setShowCategoryModal}>
        <DialogContent className="admin-modal max-w-lg">
          <DialogHeader className="modal-header">
            <DialogTitle className="modal-title">Cadastrar Nova Categoria</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit}>
            <div className="modal-content space-y-4">
              <div>
                <Label htmlFor="categoryName" className="form-label">Nome da Categoria</Label>
                <Input
                  id="categoryName"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm(prev => ({ ...prev, name: e.target.value }))}
                  className="form-input"
                  required
                />
              </div>
              <div>
                <Label htmlFor="categoryDescription" className="form-label">Descrição</Label>
                <Textarea
                  id="categoryDescription"
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm(prev => ({ ...prev, description: e.target.value }))}
                  className="form-input"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter className="modal-footer">
              <Button type="button" variant="outline" onClick={() => setShowCategoryModal(false)} className="admin-btn admin-btn-secondary">
                Cancelar
              </Button>
              <Button type="submit" className="admin-btn admin-btn-primary">
                Salvar Categoria
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Product Modal */}
      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent className="admin-modal max-w-4xl">
          <DialogHeader className="modal-header">
            <DialogTitle className="modal-title">Cadastrar Novo Produto</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleProductSubmit}>
            <div className="modal-content space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="form-label">Nome do Produto</Label>
                  <Input
                    id="name"
                    value={productForm.name}
                    onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category" className="form-label">Categoria</Label>
                  <Select
                    value={productForm.category}
                    onValueChange={(value) => setProductForm(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="form-input">
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {dbCategories.map((cat: any) => (
                        <SelectItem key={cat.id} value={String(cat.id)}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="price" className="form-label">Preço (R$)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={productForm.price}
                    onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="originalPrice" className="form-label">Preço Original (R$)</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    step="0.01"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                    className="form-input"
                  />
                </div>
                <div>
                  <Label htmlFor="stock" className="form-label">Estoque</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={productForm.stock}
                    onChange={(e) => setProductForm(prev => ({ ...prev, stock: e.target.value }))}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="images" className="form-label">Imagens do Produto</Label>
                  <Input
                    id="images"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="form-input"
                    disabled={isUploading}
                  />
                  {isUploading && (
                    <div className="mt-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                        Enviando imagens...
                      </div>
                    </div>
                  )}
                  {uploadedImages.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Imagens enviadas:</p>
                      <div className="grid grid-cols-4 gap-2">
                        {uploadedImages.map((imageUrl, index) => (
                          <div key={index} className="relative group">
                            <img 
                              src={imageUrl.startsWith('http') ? imageUrl : `http://localhost:3000${imageUrl}`} 
                              alt={`Produto ${index + 1}`}
                              className="w-full h-20 object-cover rounded border"
                              onError={(e) => {
                                e.currentTarget.src = '/placeholder-phone.png';
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setUploadedImages(prev => prev.filter((_, i) => i !== index));
                                toast.success('Imagem removida');
                              }}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="form-label">Descrição</Label>
                <Textarea
                  id="description"
                  value={productForm.description}
                  onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                  className="form-input"
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter className="modal-footer">
              <Button type="button" variant="outline" onClick={() => setShowProductModal(false)} className="admin-btn admin-btn-secondary">
                Cancelar
              </Button>
              <Button type="submit" className="admin-btn admin-btn-primary">
                Cadastrar Produto
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );

  const UsersContent = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Usuários</h1>
      </div>

      <div className="admin-table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>CPF</TableHead>
              <TableHead>Total de Pedidos</TableHead>
              <TableHead>Total Gasto</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockUsers.map(user => (
              <TableRow key={user.id}>
                <TableCell className="font-medium text-gray-900">{user.name}</TableCell>
                <TableCell className="text-gray-600">{user.email}</TableCell>
                <TableCell className="text-gray-600">{user.phone}</TableCell>
                <TableCell className="text-gray-600">{user.cpf}</TableCell>
                <TableCell className="text-gray-600">{user.totalOrders}</TableCell>
                <TableCell className="font-medium text-gray-900">R$ {user.totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                <TableCell>
                  <Badge className="status-badge delivered">Ativo</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="sm" className="admin-btn admin-btn-secondary">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" className="admin-btn admin-btn-secondary">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );

  const PaymentsContent = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Pagamentos</h1>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-gray-100 p-1 rounded-lg">
          <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:text-gray-900">Todos</TabsTrigger>
          <TabsTrigger value="pix" className="data-[state=active]:bg-white data-[state=active]:text-gray-900">PIX</TabsTrigger>
          <TabsTrigger value="card" className="data-[state=active]:bg-white data-[state=active]:text-gray-900">Cartão</TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-white data-[state=active]:text-gray-900">Pendentes</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="admin-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Pedido</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayments.map(payment => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium text-gray-900">{payment.id}</TableCell>
                    <TableCell className="text-gray-600">{payment.orderId}</TableCell>
                    <TableCell className="font-medium text-gray-900">{payment.customerName}</TableCell>
                    <TableCell className="font-medium text-gray-900">R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                    <TableCell className="text-gray-600">
                      <Badge className={`status-badge ${payment.method}`}>
                        {payment.method === 'pix' ? 'PIX' : 'Cartão'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={`status-badge ${payment.status}`}>
                        {payment.status === 'paid' ? 'Pago' : 
                         payment.status === 'pending' ? 'Pendente' : 
                         payment.status === 'processing' ? 'Processando' : 'Cancelado'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {new Date(payment.createdAt).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {payment.method === 'pix' && payment.pixCode && (
                          <Button
                            size="sm"
                            onClick={() => copyPixCode(payment.pixCode!)}
                            className="admin-btn admin-btn-secondary"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        )}
                        {payment.status === 'processing' && (
                          <Button
                            size="sm"
                            onClick={() => confirmPayment(payment.id)}
                            className="admin-btn admin-btn-primary"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                        <Button size="sm" className="admin-btn admin-btn-secondary">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="pix" className="space-y-4">
          <div className="admin-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Código PIX</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayments.filter(p => p.method === 'pix').map(payment => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium text-gray-900">{payment.id}</TableCell>
                    <TableCell className="font-medium text-gray-900">{payment.customerName}</TableCell>
                    <TableCell className="font-medium text-gray-900">R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                    <TableCell>
                      <Badge className={`status-badge ${payment.status}`}>
                        {payment.status === 'paid' ? 'Pago' : 
                         payment.status === 'pending' ? 'Pendente' : 
                         payment.status === 'processing' ? 'Processando' : 'Cancelado'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs font-mono text-gray-600 max-w-xs truncate">
                      {payment.pixCode}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {payment.pixCode && (
                          <Button
                            size="sm"
                            onClick={() => copyPixCode(payment.pixCode!)}
                            className="admin-btn admin-btn-secondary"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        )}
                        {payment.status === 'processing' && (
                          <Button
                            size="sm"
                            onClick={() => confirmPayment(payment.id)}
                            className="admin-btn admin-btn-primary"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="card" className="space-y-4">
          <div className="admin-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Parcelas</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayments.filter(p => p.method === 'cartao').map(payment => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium text-gray-900">{payment.id}</TableCell>
                    <TableCell className="font-medium text-gray-900">{payment.customerName}</TableCell>
                    <TableCell className="font-medium text-gray-900">R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                    <TableCell className="text-gray-600">{payment.installments}x</TableCell>
                    <TableCell>
                      <Badge className={`status-badge ${payment.status}`}>
                        {payment.status === 'paid' ? 'Pago' : 
                         payment.status === 'pending' ? 'Pendente' : 
                         payment.status === 'processing' ? 'Processando' : 'Cancelado'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {payment.status === 'pending' && (
                          <Button
                            size="sm"
                            onClick={() => confirmPayment(payment.id)}
                            className="admin-btn admin-btn-primary"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                        <Button size="sm" className="admin-btn admin-btn-secondary">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <div className="admin-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayments.filter(p => p.status === 'processing' || p.status === 'pending').map(payment => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium text-gray-900">{payment.id}</TableCell>
                    <TableCell className="font-medium text-gray-900">{payment.customerName}</TableCell>
                    <TableCell className="font-medium text-gray-900">R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                    <TableCell className="text-gray-600">
                      <Badge className={`status-badge ${payment.method}`}>
                        {payment.method === 'pix' ? 'PIX' : 'Cartão'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {new Date(payment.createdAt).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {payment.method === 'pix' && payment.pixCode && (
                          <Button
                            size="sm"
                            onClick={() => copyPixCode(payment.pixCode!)}
                            className="admin-btn admin-btn-secondary"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          onClick={() => confirmPayment(payment.id)}
                          className="admin-btn admin-btn-primary"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="admin-btn admin-btn-secondary">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );

  const ReportsContent = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Relatórios</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="admin-btn admin-btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline" className="admin-btn admin-btn-secondary">
            <Calendar className="w-4 h-4 mr-2" />
            Período
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="admin-card">
          <CardHeader>
            <CardTitle className="card-title">Vendas por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categories.map(category => (
                <div key={category.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-gray-900 font-medium">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">R$ {(Math.random() * 50000 + 10000).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    <p className="text-sm text-gray-600">{Math.floor(Math.random() * 50 + 10)} pedidos</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="admin-card">
          <CardHeader>
            <CardTitle className="card-title">Métodos de Pagamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-green-500 rounded" />
                  <span className="text-gray-900 font-medium">PIX</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">R$ 85.230,00</p>
                  <p className="text-sm text-gray-600">68% das vendas</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-500 rounded" />
                  <span className="text-gray-900 font-medium">Cartão de Crédito</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">R$ 40.200,00</p>
                  <p className="text-sm text-gray-600">32% das vendas</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="admin-card">
        <CardHeader>
          <CardTitle className="card-title">Vendas por Período</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-200">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Gráfico de vendas será exibido aqui</p>
              <p className="text-sm text-gray-500">Dados serão carregados em breve</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const SettingsContent = () => (
    <div className="space-y-6 settings-page">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#45D13E]">Configurações</h1>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-[var(--admin-card-bg)] border border-[var(--admin-border)] p-1 rounded-lg">
          <TabsTrigger value="general" className="data-[state=active]:bg-[var(--admin-accent)] data-[state=active]:text-white settings-tab-general">Geral</TabsTrigger>
          <TabsTrigger value="payment" className="data-[state=active]:bg-[var(--admin-accent)] data-[state=active]:text-white settings-tab-payment">Pagamento</TabsTrigger>
          <TabsTrigger value="shipping" className="data-[state=active]:bg-[var(--admin-accent)] data-[state=active]:text-white settings-tab-shipping">Entrega</TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-[var(--admin-accent)] data-[state=active]:text-white settings-tab-notifications">Notificações</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="card-title">Informações da Loja</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="storeName" className="form-label">Nome da Loja</Label>
                  <Input id="storeName" defaultValue="NSTECH Unaí" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="phone" className="form-label">Telefone</Label>
                  <Input id="phone" defaultValue="(38) 99803-0547" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="email" className="form-label">Email</Label>
                  <Input id="email" defaultValue="contato@nstechunai.com.br" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="address" className="form-label">Endereço</Label>
                  <Input id="address" defaultValue="Unaí, MG" className="form-input" />
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="form-label">Descrição</Label>
                <Textarea 
                  id="description" 
                  defaultValue="Sua loja de celulares de confiança em Unaí, MG." 
                  className="form-input"
                  rows={3}
                />
              </div>
              <div className="space-y-3">
                <Label className="form-label">Banner Principal</Label>
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <div className="w-full h-40 rounded-lg border border-[var(--admin-border)] bg-[rgba(255,255,255,0.03)] flex items-center justify-center overflow-hidden">
                      {siteSettings?.heroBannerUrl ? (
                        <img
                          src={siteSettings.heroBannerUrl.startsWith('http') ? siteSettings.heroBannerUrl : `http://localhost:3000${siteSettings.heroBannerUrl}`}
                          alt="Banner atual"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-sm text-[var(--admin-text-secondary)]">Sem banner enviado</span>
                      )}
                    </div>
                  </div>
                  <div className="lg:w-72 space-y-2">
                    <p className="text-sm text-[var(--admin-text-secondary)]">Resolução recomendada: 1920x900</p>
                    <Input type="file" accept="image/*" onChange={handleBannerUpload} className="form-input" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="space-y-6">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="card-title text-black">Configurações de Pagamento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-medium text-black">PIX - Aurenpay</p>
                    <p className="text-sm text-gray-600">Integração com API Aurenpay para pagamentos instantâneos</p>
                  </div>
                  <Badge className="status-badge delivered">Ativo</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-medium text-black">Cartão de Crédito</p>
                    <p className="text-sm text-gray-600">Processamento manual de cartões de crédito</p>
                  </div>
                  <Badge className="status-badge delivered">Ativo</Badge>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="maxInstallments" className="form-label text-black">Máximo de Parcelas</Label>
                  <Select defaultValue="12">
                    <SelectTrigger className="form-input text-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 6, 8, 10, 12].map(n => (
                        <SelectItem key={n} value={n.toString()}>{n}x</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="minInstallmentValue" className="form-label text-black">Valor Mínimo da Parcela</Label>
                  <Input id="minInstallmentValue" defaultValue="100.00" className="form-input text-black" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shipping" className="space-y-6">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="card-title text-black">Configurações de Entrega</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="deliveryFee" className="form-label text-black">Taxa de Entrega</Label>
                  <Input id="deliveryFee" defaultValue="0.00" className="form-input text-black" />
                </div>
                <div>
                  <Label htmlFor="freeDeliveryThreshold" className="form-label text-black">Entrega Grátis Acima de</Label>
                  <Input id="freeDeliveryThreshold" defaultValue="500.00" className="form-input text-black" />
                </div>
                <div>
                  <Label htmlFor="deliveryTime" className="form-label text-black">Tempo de Entrega</Label>
                  <Input id="deliveryTime" defaultValue="24h" className="form-input text-black" />
                </div>
                <div>
                  <Label htmlFor="deliveryArea" className="form-label text-black">Área de Entrega</Label>
                  <Input id="deliveryArea" defaultValue="Unaí e região" className="form-input text-black" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="admin-card">
            <CardHeader>
              <CardTitle className="card-title text-black">Notificações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-medium text-black">WhatsApp Business</p>
                    <p className="text-sm text-gray-600">Notificações via WhatsApp para novos pedidos</p>
                  </div>
                  <Badge className="status-badge delivered">Ativo</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-medium text-black">Email de Confirmação</p>
                    <p className="text-sm text-gray-600">Enviar email para clientes após compra</p>
                  </div>
                  <Badge className="status-badge delivered">Ativo</Badge>
                </div>
              </div>
              <div>
                <Label htmlFor="whatsappNumber" className="form-label text-black">Número WhatsApp</Label>
                <Input id="whatsappNumber" defaultValue="(38) 99803-0547" className="form-input text-black" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button className="admin-btn admin-btn-primary">
          <CheckCircle className="w-4 h-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard min-h-screen">
      {/* Sidebar */}
      <aside className={`admin-sidebar fixed inset-y-0 left-0 z-50 w-64 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-[var(--admin-border)]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-[var(--admin-accent)] rounded-lg flex items-center justify-center text-white font-bold text-xl">
              NS
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--admin-text-primary)]">Admin</h2>
              <p className="text-xs text-[var(--admin-text-secondary)]">Painel de Controle</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[var(--admin-text-secondary)]"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        <nav className="p-4 space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <li key={item.id} className="list-none">
                <button 
                  onClick={() => {
                    setActiveSection(item.id);
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm font-medium transition-colors menu-item",
                    activeSection === item.id ? "active" : ""
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </nav>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--admin-border)]">
          <Button variant="ghost" className="w-full justify-start text-[var(--admin-text-secondary)] hover:text-[var(--admin-text-primary)] hover:bg-[rgba(255,255,255,0.05)]">
            <LogOut className="w-5 h-5 mr-2" />
            Sair
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64 bg-[var(--admin-bg)] min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="bg-[var(--admin-card-bg)] shadow-sm border-b border-[var(--admin-border)] sticky top-0 z-40">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-[var(--admin-text-secondary)]"
              >
                <Menu className="h-5 w-5" />
              </Button>
              
              <div className="hidden lg:block">
                <h1 className="text-xl font-bold text-[var(--admin-text-primary)]">Painel Administrativo</h1>
                <p className="text-sm text-[var(--admin-text-secondary)]">Gestão de produtos, pedidos e clientes</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)]">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-500 font-medium">Sistema Online</span>
              </div>
              <div className="h-8 w-8 rounded-full bg-[var(--admin-accent)] flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {renderContent()}
        </main>
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        isOpen={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        onConfirmPayment={handleConfirmOrderPayment}
      />
    </div>
  );
};

export default AdminDashboard;
