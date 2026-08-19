import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  Mail, 
  ArrowLeft, 
  Check, 
  AlertCircle, 
  TrendingUp, 
  Sparkles,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  RefreshCw,
  RotateCcw,
  Clock,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Product, Order, Category } from '../../types';
import { BrandLogo } from '../common/BrandLogo';

interface AdminDashboardProps {
  onBackToBoutique: () => void;
  onRefreshProducts: () => void;
}

export function AdminDashboard({ onBackToBoutique, onRefreshProducts }: AdminDashboardProps) {
  const { user, token, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'messages'>('overview');
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalMessages: 0,
    lowStockCount: 0,
    recentOrders: [] as Order[],
    lowStockProducts: [] as Product[],
    categoryBreakdown: [] as { category: string; count: number; revenue: number }[]
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Search & Filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [messageSearch, setMessageSearch] = useState('');

  // Product Editing / Creation Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Necklaces',
    price: 450000,
    originalPrice: 520000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    description: 'Handcrafted with bespoke ethical gems and precious metals.',
    material: '18k Solid Rose Gold, Brilliant Cut Diamond',
    size: '16 inch, 18 inch',
    stock: 10,
    featured: false,
    isNewArrival: true
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Safe Load Admin Data
  const fetchAllAdminData = async () => {
    try {
      setIsRefreshing(true);
      const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

      // 1. Fetch Stats
      try {
        const statsRes = await fetch('/api/admin/stats', { headers: authHeaders });
        if (statsRes.ok) {
          const data = await statsRes.json();
          if (data && data.stats) {
            setStats({
              totalProducts: data.stats.totalProducts ?? 0,
              totalOrders: data.stats.totalOrders ?? 0,
              totalRevenue: data.stats.totalRevenue ?? 0,
              totalUsers: data.stats.totalUsers ?? 0,
              totalMessages: data.stats.totalMessages ?? 0,
              lowStockCount: data.stats.lowStockCount ?? 0,
              recentOrders: Array.isArray(data.stats.recentOrders) ? data.stats.recentOrders : [],
              lowStockProducts: Array.isArray(data.stats.lowStockProducts) ? data.stats.lowStockProducts : [],
              categoryBreakdown: Array.isArray(data.stats.categoryBreakdown) ? data.stats.categoryBreakdown : []
            });
          }
        }
      } catch (err) {
        console.warn('Could not fetch admin stats:', err);
      }

      // 2. Fetch Products
      try {
        const productsRes = await fetch('/api/products');
        if (productsRes.ok) {
          const data = await productsRes.json();
          setProducts(Array.isArray(data.products) ? data.products : []);
        }
      } catch (err) {
        console.warn('Could not fetch products:', err);
      }

      // 3. Fetch Orders
      try {
        const ordersRes = await fetch('/api/orders', { headers: authHeaders });
        if (ordersRes.ok) {
          const data = await ordersRes.json();
          setOrders(Array.isArray(data.orders) ? data.orders : []);
        }
      } catch (err) {
        console.warn('Could not fetch orders:', err);
      }

      // 4. Fetch Messages
      try {
        const msgsRes = await fetch('/api/contact', { headers: authHeaders });
        if (msgsRes.ok) {
          const data = await msgsRes.json();
          setMessages(Array.isArray(data.messages) ? data.messages : []);
        }
      } catch (err) {
        console.warn('Could not fetch messages:', err);
      }

    } catch (err: any) {
      console.error('Error fetching admin data', err);
      setErrorMessage('Failed to load some admin data. Please check your connection.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAllAdminData();
  }, [token]);

  // Open Create Modal
  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'Necklaces',
      price: 450000,
      originalPrice: 520000,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      description: 'Handcrafted in 18k solid gold with bespoke ethical gems.',
      material: '18k Rose Gold, Brilliant Cut Diamond',
      size: '16 inch, 18 inch',
      stock: 12,
      featured: true,
      isNewArrival: true
    });
    setIsProductModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name || '',
      category: prod.category || 'Necklaces',
      price: prod.price || 0,
      originalPrice: prod.originalPrice || prod.price || 0,
      image: prod.image || '',
      description: prod.description || '',
      material: prod.material || '',
      size: prod.size || '',
      stock: prod.stock ?? 10,
      featured: Boolean(prod.featured),
      isNewArrival: Boolean(prod.isNewArrival)
    });
    setIsProductModalOpen(true);
  };

  // Save Product (Create or Update)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!token) {
        setErrorMessage('Authentication session expired. Please sign in again.');
        return;
      }

      if (editingProduct) {
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(productForm)
        });
        const data = await res.json();
        if (res.ok) {
          setActionMessage(`“${productForm.name}” updated successfully.`);
          setIsProductModalOpen(false);
          fetchAllAdminData();
          onRefreshProducts();
        } else {
          setErrorMessage(data.error || 'Failed to update creation.');
        }
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(productForm)
        });
        const data = await res.json();
        if (res.ok) {
          setActionMessage(`“${productForm.name}” added to the atelier catalog.`);
          setIsProductModalOpen(false);
          fetchAllAdminData();
          onRefreshProducts();
        } else {
          setErrorMessage(data.error || 'Failed to add creation.');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error saving product.');
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setActionMessage('Creation removed from catalog.');
        setDeleteConfirmId(null);
        fetchAllAdminData();
        onRefreshProducts();
      } else {
        const data = await res.json();
        setErrorMessage(data.error || 'Failed to delete piece.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting product.');
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setActionMessage(`Order #${orderId.substring(0, 8)} status updated to ${newStatus.toUpperCase()}.`);
        fetchAllAdminData();
      } else {
        const data = await res.json();
        setErrorMessage(data.error || 'Failed to update order status.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to communicate with server.');
    }
  };

  // Reset Demo Data
  const handleResetData = async () => {
    if (!window.confirm('Reset all catalog, orders, and message records to factory demo state?')) return;
    try {
      const res = await fetch('/api/admin/reset-data', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setActionMessage('All demo catalog and order data successfully refreshed.');
        fetchAllAdminData();
        onRefreshProducts();
      }
    } catch (err: any) {
      setErrorMessage('Could not reset data: ' + err.message);
    }
  };

  // Filtered Lists
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                          (p.sku && p.sku.toLowerCase().includes(productSearch.toLowerCase())) ||
                          (p.material && p.material.toLowerCase().includes(productSearch.toLowerCase()));
    const matchesCat = productCategoryFilter === 'All' || p.category.toLowerCase() === productCategoryFilter.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
                          o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
                          o.email.toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = orderStatusFilter === 'All' || o.status.toLowerCase() === orderStatusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const filteredMessages = messages.filter(m => {
    return (m.name || '').toLowerCase().includes(messageSearch.toLowerCase()) ||
           (m.email || '').toLowerCase().includes(messageSearch.toLowerCase()) ||
           (m.message || '').toLowerCase().includes(messageSearch.toLowerCase());
  });

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
        <div className="bg-[#111111] p-8 rounded-3xl border border-white/10 text-center max-w-md space-y-4 shadow-2xl text-[#F5F5F0]">
          <ShieldCheck className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="font-serif text-2xl text-[#F5F5F0] font-light">Restricted Atelier Access</h2>
          <p className="text-xs text-stone-400">You must be logged in as an authorized Accessories by Rose administrator to access the Studio Management Portal.</p>
          <button
            onClick={onBackToBoutique}
            className="px-6 py-2.5 bg-[#C5A059] text-black text-xs uppercase tracking-widest font-bold rounded-full hover:bg-[#d8b46e]"
          >
            Return to Boutique
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Admin Header Bar */}
        <div className="bg-[#111111] text-[#FAF5F0] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <BrandLogo size="lg" />
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[#C5A059] text-[10px] uppercase tracking-[0.25em] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <span>Accessories by Rose Master Console</span>
              </div>
              <h1 className="font-serif text-3xl text-white font-light">
                Atelier Management Studio
              </h1>
              <p className="text-xs text-stone-400 font-light">
                Logged in as <span className="text-[#C5A059] font-medium">{user?.email || 'admin@accessoriesbyrose.com'}</span> • High Jewelry Inventory & Commissions
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={fetchAllAdminData}
              disabled={isRefreshing}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-stone-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-white/10 transition-all flex items-center gap-2"
              title="Refresh all metrics"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#C5A059]' : ''}`} />
              <span>{isRefreshing ? 'Syncing...' : 'Sync Data'}</span>
            </button>

            <button
              onClick={handleResetData}
              className="px-4 py-2.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-rose-800/40 transition-all flex items-center gap-2"
              title="Reset to fresh demo catalog"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Data</span>
            </button>

            <button
              onClick={onBackToBoutique}
              className="px-5 py-2.5 bg-[#C5A059] hover:bg-[#d8b46e] text-black rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Public Boutique</span>
            </button>
          </div>
        </div>

        {/* Action Toast / Success Message */}
        {actionMessage && (
          <div className="p-4 bg-emerald-950/80 border border-emerald-700 text-emerald-200 text-xs rounded-2xl flex items-center justify-between shadow-lg animate-fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-medium">{actionMessage}</span>
            </div>
            <button onClick={() => setActionMessage(null)} className="text-emerald-400 hover:text-white text-xs underline font-semibold ml-4">
              Dismiss
            </button>
          </div>
        )}

        {/* Error Toast Message */}
        {errorMessage && (
          <div className="p-4 bg-rose-950/80 border border-rose-700 text-rose-200 text-xs rounded-2xl flex items-center justify-between shadow-lg animate-fade-in">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span className="font-medium">{errorMessage}</span>
            </div>
            <button onClick={() => setErrorMessage(null)} className="text-rose-400 hover:text-white text-xs underline font-semibold ml-4">
              Dismiss
            </button>
          </div>
        )}

        {/* Admin Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/10">
          {[
            { id: 'overview', label: 'Executive Metrics', icon: TrendingUp },
            { id: 'products', label: `Jewelry Catalog (${products.length})`, icon: Package },
            { id: 'orders', label: `Commissions & Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'messages', label: `Concierge Messages (${messages.length})`, icon: Mail }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#C5A059] text-black font-bold shadow-md border border-[#C5A059]'
                    : 'bg-[#111111] text-stone-300 hover:bg-white/5 border border-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-black' : 'text-[#C5A059]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="py-20 text-center space-y-4">
            <div className="w-10 h-10 border-2 border-[#C5A059] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs uppercase tracking-widest text-stone-400">Loading Atelier Master Records...</p>
          </div>
        )}

        {!loading && (
          <>
            {/* TAB 1: EXECUTIVE METRICS */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* KPI Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  <div className="bg-[#111111] p-6 rounded-3xl border border-white/10 shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-stone-400">
                      <span className="text-[10px] uppercase tracking-wider font-bold">Total Revenue</span>
                      <div className="w-8 h-8 rounded-full bg-emerald-950/60 text-emerald-400 flex items-center justify-center">
                        <DollarSign className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-[#C5A059]">₦{(stats.totalRevenue || 0).toLocaleString()}</h3>
                    <p className="text-[11px] text-emerald-400 font-medium">All settled client commissions</p>
                  </div>

                  <div className="bg-[#111111] p-6 rounded-3xl border border-white/10 shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-stone-400">
                      <span className="text-[10px] uppercase tracking-wider font-bold">Total Orders</span>
                      <div className="w-8 h-8 rounded-full bg-amber-950/60 text-amber-400 flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-[#F5F5F0]">{stats.totalOrders || orders.length || 0}</h3>
                    <p className="text-[11px] text-stone-400 font-light">Worldwide bespoke deliveries</p>
                  </div>

                  <div className="bg-[#111111] p-6 rounded-3xl border border-white/10 shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-stone-400">
                      <span className="text-[10px] uppercase tracking-wider font-bold">Active Creations</span>
                      <div className="w-8 h-8 rounded-full bg-indigo-950/60 text-indigo-400 flex items-center justify-center">
                        <Package className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-[#F5F5F0]">{stats.totalProducts || products.length || 0}</h3>
                    <p className="text-[11px] text-stone-400 font-light">Across 5 fine jewelry categories</p>
                  </div>

                  <div className="bg-[#111111] p-6 rounded-3xl border border-white/10 shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-stone-400">
                      <span className="text-[10px] uppercase tracking-wider font-bold">Concierge Inquiries</span>
                      <div className="w-8 h-8 rounded-full bg-rose-950/60 text-rose-400 flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-[#F5F5F0]">{stats.totalMessages || messages.length || 0}</h3>
                    <p className="text-[11px] text-stone-400 font-light">Private appointments & custom bridal</p>
                  </div>

                </div>

                {/* Low Stock Warning Banner */}
                {(stats.lowStockProducts || []).length > 0 && (
                  <div className="bg-amber-950/40 border border-amber-800/60 rounded-3xl p-6 space-y-3">
                    <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs uppercase tracking-wider">
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                      <span>Atelier Restock Notice ({stats.lowStockProducts.length} items below 5 units)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {stats.lowStockProducts.map(p => (
                        <div key={p.id} className="bg-[#111111] p-3 rounded-xl border border-amber-800/40 flex items-center gap-3">
                          <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-serif font-light text-[#F5F5F0] truncate">{p.name}</p>
                            <p className="text-[11px] text-amber-400 font-medium">{p.stock} units remaining</p>
                          </div>
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="px-2.5 py-1 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-[10px] uppercase font-bold rounded-lg"
                          >
                            Restock
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recent Orders Overview */}
                <div className="bg-[#111111] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-[#F5F5F0] font-light">Recent Client Commissions</h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#C5A059] hover:underline uppercase tracking-wider font-semibold"
                    >
                      View All ({orders.length}) →
                    </button>
                  </div>

                  {(stats.recentOrders || orders.slice(0, 5)).length === 0 ? (
                    <p className="text-xs text-stone-500 py-6 text-center">No orders have been recorded yet.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 text-stone-400 uppercase tracking-wider text-[10px]">
                            <th className="pb-3 font-semibold">Order ID</th>
                            <th className="pb-3 font-semibold">Client</th>
                            <th className="pb-3 font-semibold">Items</th>
                            <th className="pb-3 font-semibold">Amount</th>
                            <th className="pb-3 font-semibold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {(stats.recentOrders || orders.slice(0, 5)).map(o => (
                            <tr key={o.id} className="hover:bg-white/5 transition-colors">
                              <td className="py-3.5 font-mono font-bold text-[#F5F5F0]">{o.orderNumber}</td>
                              <td className="py-3.5 text-stone-300">{o.customerName}</td>
                              <td className="py-3.5 text-stone-400">{(o.items || []).length} items</td>
                              <td className="py-3.5 font-serif font-bold text-[#C5A059]">₦{(o.total || 0).toLocaleString()}</td>
                              <td className="py-3.5">
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-white/10 text-stone-200">
                                  {o.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 2: JEWELRY CATALOG (CRUD) */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">High Jewelry Catalog</h3>
                    <p className="text-xs text-stone-400 font-light mt-0.5">Manage product listings, pricing, materials, sizes, and atelier stock levels.</p>
                  </div>

                  <button
                    id="admin-add-product-btn"
                    onClick={handleOpenCreateModal}
                    className="px-5 py-3 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#d8b46e] transition-all flex items-center gap-2 shadow-lg shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-black" />
                    <span>Add New Creation</span>
                  </button>
                </div>

                {/* Filter & Search Bar */}
                <div className="flex flex-col sm:flex-row gap-3 bg-[#111111] p-4 rounded-2xl border border-white/10">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
                    <input
                      type="text"
                      placeholder="Search jewelry by name, SKU, or material..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-[#161616] border border-white/10 rounded-xl text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="px-4 py-2 bg-[#161616] border border-white/10 rounded-xl text-xs text-stone-300 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="All">All Categories</option>
                    <option value="Necklaces">Necklaces</option>
                    <option value="Rings">Rings</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                    <option value="Jewelry Sets">Jewelry Sets</option>
                  </select>
                </div>

                {/* Products Table */}
                <div className="bg-[#111111] rounded-3xl border border-white/10 overflow-hidden shadow-sm">
                  {filteredProducts.length === 0 ? (
                    <div className="py-16 text-center space-y-3">
                      <Package className="w-8 h-8 text-stone-600 mx-auto" />
                      <p className="text-sm text-stone-400">No creations found matching your filter criteria.</p>
                      <button
                        onClick={() => { setProductSearch(''); setProductCategoryFilter('All'); }}
                        className="text-xs text-[#C5A059] underline uppercase tracking-wider"
                      >
                        Clear Filters
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#161616] border-b border-white/10 text-stone-400 uppercase tracking-wider text-[10px]">
                          <tr>
                            <th className="p-4 font-semibold">Jewel</th>
                            <th className="p-4 font-semibold">Category</th>
                            <th className="p-4 font-semibold">Price</th>
                            <th className="p-4 font-semibold">Stock</th>
                            <th className="p-4 font-semibold">Material</th>
                            <th className="p-4 font-semibold">Badges</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {filteredProducts.map(p => (
                            <tr key={p.id} className="hover:bg-white/5 transition-colors">
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0" />
                                  <div className="min-w-0">
                                    <p className="font-serif text-sm font-light text-[#F5F5F0] truncate max-w-xs">{p.name}</p>
                                    <p className="text-[10px] text-stone-500 font-mono">SKU: {p.sku || 'N/A'}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 text-stone-300 font-medium">{p.category}</td>
                              <td className="p-4 font-serif font-bold text-[#C5A059]">₦{(p.price || 0).toLocaleString()}</td>
                              <td className="p-4">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${p.stock <= 4 ? 'bg-rose-950/60 text-rose-300 border border-rose-800' : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'}`}>
                                  {p.stock} in stock
                                </span>
                              </td>
                              <td className="p-4 text-stone-400 max-w-xs truncate">{p.material || 'Solid Gold'}</td>
                              <td className="p-4">
                                <div className="flex gap-1 flex-wrap">
                                  {p.featured && <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 rounded text-[9px] uppercase tracking-wider font-bold">Featured</span>}
                                  {p.isNewArrival && <span className="px-2 py-0.5 bg-rose-950/60 text-rose-300 border border-rose-800 rounded text-[9px] uppercase tracking-wider font-bold">New</span>}
                                </div>
                              </td>
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => handleOpenEditModal(p)}
                                    className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                                    title="Edit product"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => setDeleteConfirmId(p.id)}
                                    className="p-2 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-950/40 transition-colors"
                                    title="Delete product"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 3: COMMISSIONS & ORDERS MANAGEMENT */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">Client Commissions & Order Fulfillment</h3>
                    <p className="text-xs text-stone-400 font-light mt-0.5">Manage tracking numbers, courier dispatches, and delivery status updates.</p>
                  </div>
                </div>

                {/* Filter & Search Bar */}
                <div className="flex flex-col sm:flex-row gap-3 bg-[#111111] p-4 rounded-2xl border border-white/10">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
                    <input
                      type="text"
                      placeholder="Search orders by Order Number, Client Name, or Email..."
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-[#161616] border border-white/10 rounded-xl text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="px-4 py-2 bg-[#161616] border border-white/10 rounded-xl text-xs text-stone-300 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="processing">Processing / Handcrafting</option>
                    <option value="shipped">Shipped / Dispatched</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {filteredOrders.length === 0 ? (
                  <div className="bg-[#111111] rounded-3xl p-12 text-center border border-white/10 space-y-3">
                    <ShoppingBag className="w-8 h-8 text-stone-600 mx-auto" />
                    <p className="text-sm text-stone-400">No client orders match your search.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredOrders.map(order => (
                      <div key={order.id} className="bg-[#111111] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-sm space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
                          <div>
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-base font-bold text-[#F5F5F0]">{order.orderNumber}</span>
                              <span className="text-xs text-stone-400">• {new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-xs text-stone-300 mt-1">Client: <strong className="text-white">{order.customerName}</strong> ({order.email}) • Courier Phone: {order.phone || 'N/A'}</p>
                            <p className="text-xs text-stone-400">Address: {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.country}</p>
                            {order.giftNote && (
                              <p className="text-xs text-[#C5A059] bg-[#C5A059]/10 p-2 rounded-lg mt-2 border border-[#C5A059]/30">
                                <strong>Calligraphy Gift Note:</strong> &ldquo;{order.giftNote}&rdquo;
                              </p>
                            )}
                          </div>

                          {/* Status Update Dropdown */}
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-stone-400 font-semibold uppercase tracking-wider">Status:</span>
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                              className="px-3.5 py-2 rounded-xl border border-white/10 text-xs font-semibold uppercase bg-[#161616] text-[#F5F5F0] focus:outline-none focus:border-[#C5A059] cursor-pointer"
                            >
                              <option value="processing">Atelier Processing</option>
                              <option value="shipped">Dispatched (Shipped)</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </div>
                        </div>

                        {/* Itemized row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {(order.items || []).map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-2 rounded-xl bg-[#161616] border border-white/5">
                              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-serif font-light text-[#F5F5F0] truncate">{item.name}</p>
                                <p className="text-[11px] text-stone-400">Qty: {item.quantity} • ₦{(item.price || 0).toLocaleString()}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2 text-xs text-stone-400">
                          <span>Tracking Number: <strong className="font-mono text-[#C5A059]">{order.trackingNumber || 'PENDING'}</strong></span>
                          <span className="text-base font-serif font-bold text-[#C5A059]">Settled: ₦{(order.total || 0).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: CONCIERGE MESSAGES */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">Concierge Inquiries Inbox</h3>
                    <p className="text-xs text-stone-400 font-light mt-0.5">Direct messages submitted from the public Accessories by Rose contact form.</p>
                  </div>
                </div>

                <div className="relative bg-[#111111] p-4 rounded-2xl border border-white/10">
                  <Search className="w-4 h-4 absolute left-7.5 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    type="text"
                    placeholder="Search messages by sender name, email, or content..."
                    value={messageSearch}
                    onChange={(e) => setMessageSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-[#161616] border border-white/10 rounded-xl text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                {filteredMessages.length === 0 ? (
                  <div className="bg-[#111111] rounded-3xl p-12 text-center border border-white/10 space-y-3">
                    <Mail className="w-8 h-8 text-stone-600 mx-auto" />
                    <p className="text-sm text-stone-400">No client concierge messages currently.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredMessages.map(msg => (
                      <div key={msg.id} className="bg-[#111111] rounded-3xl p-6 border border-white/10 shadow-sm space-y-4 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-serif text-base font-light text-[#F5F5F0]">{msg.name}</h4>
                              <a href={`mailto:${msg.email}`} className="text-xs text-[#C5A059] hover:underline font-medium">{msg.email}</a>
                              {msg.phone && <p className="text-xs text-stone-400">Phone: {msg.phone}</p>}
                            </div>
                            <span className="text-[10px] text-stone-500 font-mono">
                              {new Date(msg.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          {msg.subject && (
                            <p className="text-xs uppercase tracking-wider font-medium text-stone-300 bg-[#161616] px-3 py-1 rounded-lg border border-white/5">
                              Subject: {msg.subject}
                            </p>
                          )}

                          <div className="p-4 rounded-2xl bg-[#161616] border border-white/5 text-xs text-stone-300 leading-relaxed font-light">
                            &ldquo;{msg.message}&rdquo;
                          </div>
                        </div>

                        <a
                          href={`mailto:${msg.email}?subject=Re: Accessories by Rose Concierge Inquiry`}
                          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A059] hover:underline pt-2"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Reply via Email Client</span>
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* PRODUCT ADD / EDIT MODAL */}
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsProductModalOpen(false)} />
            
            <div className="relative bg-[#111111] text-[#F5F5F0] rounded-3xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden shadow-2xl border border-white/10 z-10 my-8">
              <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">
                  {editingProduct ? 'Edit Jewelry Piece' : 'Add New High Jewelry Creation'}
                </h3>
                <button onClick={() => setIsProductModalOpen(false)} className="p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-white/10 cursor-pointer">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 pt-4 max-h-[75vh] overflow-y-auto pr-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Piece Name *</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="e.g. Celestial Rose Diamond Collar"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] placeholder-stone-600 text-xs focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Category *</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs font-medium focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="Necklaces">Necklaces</option>
                      <option value="Rings">Rings</option>
                      <option value="Earrings">Earrings</option>
                      <option value="Bracelets">Bracelets</option>
                      <option value="Jewelry Sets">Jewelry Sets</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Price (₦ NGN) *</label>
                    <input
                      type="number"
                      required
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs font-mono focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Original Price (₦)</label>
                    <input
                      type="number"
                      value={productForm.originalPrice}
                      onChange={(e) => setProductForm({ ...productForm, originalPrice: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs font-mono focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Atelier Stock *</label>
                    <input
                      type="number"
                      required
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs font-mono focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Image Photo URL *</label>
                  <input
                    type="url"
                    required
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] placeholder-stone-600 text-xs focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Material & Gem Specifications</label>
                  <input
                    type="text"
                    value={productForm.material}
                    onChange={(e) => setProductForm({ ...productForm, material: e.target.value })}
                    placeholder="18k Solid Rose Gold, Akoya Pearls, Conflict-Free Diamonds"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] placeholder-stone-600 text-xs focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Available Sizes / Lengths (comma-separated)</label>
                  <input
                    type="text"
                    value={productForm.size}
                    onChange={(e) => setProductForm({ ...productForm, size: e.target.value })}
                    placeholder="16 inch, 18 inch, 20 inch"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] placeholder-stone-600 text-xs focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Description</label>
                  <textarea
                    rows={3}
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs resize-none focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-xs font-medium text-stone-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.featured}
                      onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                      className="rounded border-white/20 bg-[#161616] text-[#C5A059] focus:ring-[#C5A059]"
                    />
                    <span>Highlight on Home Page (Featured)</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-medium text-stone-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.isNewArrival}
                      onChange={(e) => setProductForm({ ...productForm, isNewArrival: e.target.checked })}
                      className="rounded border-white/20 bg-[#161616] text-[#C5A059] focus:ring-[#C5A059]"
                    />
                    <span>Mark as New Arrival</span>
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="px-6 py-2.5 border border-white/20 text-stone-300 text-xs font-semibold rounded-full hover:bg-white/10 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2.5 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#d8b46e] shadow-lg cursor-pointer"
                  >
                    Save Creation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* DELETE CONFIRMATION MODAL */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setDeleteConfirmId(null)} />
            <div className="relative bg-[#111111] text-[#F5F5F0] rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-white/10 z-10">
              <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <h4 className="font-serif text-xl text-[#F5F5F0] font-light">Confirm Deletion</h4>
              <p className="text-xs text-stone-400">Are you sure you want to permanently remove this jewelry creation from the catalog?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-2.5 border border-white/20 text-stone-300 rounded-full text-xs font-semibold hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteProduct(deleteConfirmId)}
                  className="flex-1 py-2.5 bg-rose-600 text-white rounded-full text-xs font-semibold hover:bg-rose-700 shadow-md cursor-pointer"
                >
                  Delete Piece
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
