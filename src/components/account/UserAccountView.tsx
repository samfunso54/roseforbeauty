import React, { useState, useEffect } from 'react';
import { 
  User as UserIcon, 
  Package, 
  Heart, 
  ShieldCheck, 
  LogOut, 
  Clock, 
  Truck, 
  CheckCircle2, 
  ShoppingBag, 
  Trash2, 
  MapPin, 
  Lock,
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { Order, Product } from '../../types';

interface UserAccountViewProps {
  onBackToBoutique: () => void;
  onSelectProduct: (product: Product) => void;
}

export function UserAccountView({ onBackToBoutique, onSelectProduct }: UserAccountViewProps) {
  const { user, token, logout, updateProfile } = useAuth();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile' | 'security'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Profile Form State
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileAddress, setProfileAddress] = useState(user?.shippingAddress || {
    street: '14A Admiralty Way',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    postalCode: '100001'
  });
  const [profileSaveSuccess, setProfileSaveSuccess] = useState(false);

  // Security Form State
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passSaveMsg, setPassSaveMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Fetch orders on mount
  useEffect(() => {
    async function fetchUserOrders() {
      if (!token) return;
      try {
        const res = await fetch('/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoadingOrders(false);
      }
    }
    fetchUserOrders();
  }, [token]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateProfile({
      name: profileName,
      phone: profilePhone,
      shippingAddress: profileAddress
    });
    if (res.success) {
      setProfileSaveSuccess(true);
      setTimeout(() => setProfileSaveSuccess(false), 3000);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPass || !newPass) return;
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ currentPassword: currentPass, newPassword: newPass })
      });
      const data = await res.json();
      if (res.ok) {
        setPassSaveMsg({ type: 'success', text: 'Password successfully updated.' });
        setCurrentPass('');
        setNewPass('');
      } else {
        setPassSaveMsg({ type: 'error', text: data.error || 'Failed to update password.' });
      }
    } catch {
      setPassSaveMsg({ type: 'error', text: 'Password update service error.' });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processing':
        return <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-[10px] uppercase tracking-wider font-semibold">Atelier Processing</span>;
      case 'shipped':
        return <span className="px-3 py-1 bg-sky-50 text-sky-800 border border-sky-200 rounded-full text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1"><Truck className="w-3 h-3" /> Dispatched</span>;
      case 'delivered':
        return <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Delivered</span>;
      default:
        return <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-[10px] uppercase tracking-wider font-semibold">{status}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Breadcrumb & User Welcome Banner */}
        <div className="bg-[#111111] text-[#FAF5F0] rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 z-10">
            <div className="inline-flex items-center gap-2 text-[#C5A059] text-[11px] uppercase tracking-[0.25em] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Private Patron Salon</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-white font-normal">
              Welcome, {user?.name || 'Valued Patron'}
            </h1>
            <p className="text-xs text-stone-400 font-light">
              Member Tier: <span className="text-[#C5A059] font-semibold uppercase tracking-wider">{user?.role === 'admin' ? 'Atelier Director (Admin)' : 'Rose Diamond Circle'}</span> • {user?.email}
            </p>
          </div>

          <div className="flex items-center gap-3 z-10">
            <button
              onClick={onBackToBoutique}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold uppercase tracking-wider border border-white/20 transition-all"
            >
              ← Boutique
            </button>
            <button
              onClick={logout}
              className="px-5 py-2.5 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-rose-800/50 transition-all flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation & Account Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-3 space-y-2">
            <div className="bg-[#111111] rounded-2xl p-3 border border-white/10 shadow-sm space-y-1">
              {[
                { id: 'orders', label: 'Orders & Commissions', icon: Package, badge: orders.length },
                { id: 'wishlist', label: 'Saved Wishlist', icon: Heart, badge: wishlist.length },
                { id: 'profile', label: 'Salon Profile & Address', icon: MapPin },
                { id: 'security', label: 'Security & Password', icon: Lock }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#C5A059] text-black font-bold shadow-md'
                        : 'text-stone-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </div>
                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${activeTab === tab.id ? 'bg-black text-[#C5A059]' : 'bg-white/10 text-stone-300'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Main Content Panel */}
          <div className="lg:col-span-9">
            
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">Your Atelier Commissions</h3>
                    <p className="text-xs text-stone-400 font-light mt-0.5">Track shipment progress, certificates, and itemized receipts.</p>
                  </div>
                </div>

                {loadingOrders ? (
                  <div className="p-12 text-center text-stone-500 text-xs">Loading your private commissions...</div>
                ) : orders.length > 0 ? (
                  <div className="space-y-6">
                    {orders.map(order => (
                      <div
                        key={order.id}
                        className="bg-[#111111] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-sm space-y-6"
                      >
                        {/* Order Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/5">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-stone-500">Order Number</span>
                            <h4 className="font-mono text-base font-bold text-[#F5F5F0]">{order.orderNumber}</h4>
                            <p className="text-[11px] text-stone-400">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                          </div>

                          <div className="flex flex-col sm:items-end gap-1">
                            {getStatusBadge(order.status)}
                            <p className="text-xs text-stone-400">Tracking: <span className="font-mono font-medium text-[#C5A059]">{order.trackingNumber}</span></p>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 rounded-xl object-cover border border-white/10 bg-[#161616]"
                                referrerPolicy="no-referrer"
                              />
                              <div className="flex-1 min-w-0">
                                <h5 className="font-serif text-sm font-light text-[#F5F5F0] truncate">{item.name}</h5>
                                <p className="text-[11px] text-stone-400">Size: {item.selectedSize || 'Standard'} • Qty: {item.quantity}</p>
                              </div>
                              <p className="font-serif text-sm font-bold text-[#C5A059]">₦{(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                          ))}
                        </div>

                        {/* Order Footer & Price */}
                        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="text-xs text-stone-400 space-y-0.5">
                            <p>Delivery To: <strong className="text-stone-200">{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.country}</strong></p>
                            <p>Payment: <span className="font-medium text-stone-300">{order.paymentMethod}</span></p>
                          </div>

                          <div className="text-right">
                            <span className="text-[11px] text-stone-500 uppercase tracking-wider">Total Settled</span>
                            <p className="font-serif text-2xl font-bold text-[#C5A059]">₦{order.total.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-[#111111] rounded-3xl border border-white/10 space-y-4">
                    <Package className="w-12 h-12 text-stone-600 mx-auto" />
                    <h4 className="font-serif text-lg text-[#F5F5F0] font-light">No commissions placed yet</h4>
                    <p className="text-xs text-stone-400 max-w-sm mx-auto">When you acquire an Accessories by Rose creation, your real-time tracking will appear here.</p>
                    <button
                      onClick={onBackToBoutique}
                      className="px-6 py-2.5 bg-[#C5A059] text-black text-xs uppercase tracking-widest font-bold rounded-full hover:bg-[#d8b46e] transition-colors"
                    >
                      Browse Boutique
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">Your Saved Pieces</h3>
                    <p className="text-xs text-stone-400 font-light mt-0.5">Creations reserved for your future milestones.</p>
                  </div>
                </div>

                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {wishlist.map(product => (
                      <div
                        key={product.id}
                        className="bg-[#111111] rounded-2xl p-4 border border-white/10 shadow-sm flex flex-col justify-between space-y-4"
                      >
                        <div className="flex gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-24 h-24 rounded-xl object-cover border border-white/10 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="space-y-1 min-w-0">
                            <span className="text-[10px] uppercase tracking-wider text-[#C5A059] font-bold">{product.category}</span>
                            <h4 className="font-serif text-base font-light text-[#F5F5F0] truncate">{product.name}</h4>
                            <p className="font-serif text-base font-bold text-[#C5A059]">₦{product.price.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                          <button
                            onClick={() => {
                              addItem(product, 1);
                              removeFromWishlist(product.id);
                            }}
                            className="flex-1 py-2 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#d8b46e] transition-all flex items-center justify-center gap-1.5"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Move To Bag</span>
                          </button>

                          <button
                            onClick={() => removeFromWishlist(product.id)}
                            className="p-2 border border-white/10 text-stone-400 hover:text-rose-400 rounded-xl hover:bg-white/5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-[#111111] rounded-3xl border border-white/10 space-y-4">
                    <Heart className="w-12 h-12 text-stone-600 mx-auto" />
                    <h4 className="font-serif text-lg text-[#F5F5F0] font-light">Your wishlist is empty</h4>
                    <p className="text-xs text-stone-400 max-w-sm mx-auto">Click the heart icon on any jewelry piece to save it to your private portfolio.</p>
                  </div>
                )}
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="bg-[#111111] rounded-3xl p-8 border border-white/10 shadow-sm space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">Salon Profile & Preferred Address</h3>
                  <p className="text-xs text-stone-400 font-light mt-0.5">Manage your personal details for white-glove courier fulfillment.</p>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Full Name</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Email (Account Primary)</label>
                      <input
                        type="email"
                        disabled
                        value={user?.email || ''}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616]/50 text-stone-500 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Courier Phone</label>
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      placeholder="+234 800 242 7673"
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] placeholder-stone-600 text-xs focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Street Address</label>
                    <input
                      type="text"
                      value={profileAddress.street}
                      onChange={(e) => setProfileAddress({ ...profileAddress, street: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium uppercase tracking-wider text-stone-300">City</label>
                      <input
                        type="text"
                        value={profileAddress.city}
                        onChange={(e) => setProfileAddress({ ...profileAddress, city: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium uppercase tracking-wider text-stone-300">State / Region</label>
                      <input
                        type="text"
                        value={profileAddress.state}
                        onChange={(e) => setProfileAddress({ ...profileAddress, state: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Country</label>
                      <input
                        type="text"
                        value={profileAddress.country}
                        onChange={(e) => setProfileAddress({ ...profileAddress, country: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>
                  </div>

                  {profileSaveSuccess && (
                    <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs rounded-xl flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Your profile details have been saved.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-lg"
                  >
                    SAVE PROFILE SETTINGS
                  </button>
                </form>
              </div>
            )}

            {/* SECURITY TAB */}
            {activeTab === 'security' && (
              <div className="bg-[#111111] rounded-3xl p-8 border border-white/10 shadow-sm space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">Security & Access Key</h3>
                  <p className="text-xs text-stone-400 font-light mt-0.5">Protect your private patron account with a secure passphrase.</p>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">Current Password</label>
                    <input
                      type="password"
                      required
                      value={currentPass}
                      onChange={(e) => setCurrentPass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wider text-stone-300">New Password (Min 6 chars)</label>
                    <input
                      type="password"
                      required
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-[#F5F5F0] text-xs focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  {passSaveMsg && (
                    <div className={`p-3 text-xs rounded-xl ${passSaveMsg.type === 'success' ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800' : 'bg-rose-950/60 text-rose-300 border border-rose-800'}`}>
                      {passSaveMsg.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-lg"
                  >
                    UPDATE PASSWORD
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
