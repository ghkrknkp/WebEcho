import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Tag, ShieldCheck, CreditCard } from 'lucide-react';
import RazorpayModal from '../../components/RazorpayModal';
import { apiUrl } from '../../lib/api';

interface CartProps {
  cartItems: any[];
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  user: any;
}

export default function Cart({ cartItems, onRemoveFromCart, onClearCart, user }: CartProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  
  // Razorpay display trigger
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [createdOrderRef, setCreatedOrderRef] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'WELCOME20') {
      setAppliedDiscount(0.20);
      setCouponMsg('Success! Promo code WELCOME20 applied: 20% discount.');
    } else {
      setCouponMsg('Invalid coupon code. Try WELCOME20.');
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, it) => acc + it.price, 0);
  };

  const getTotals = () => {
    const sub = calculateSubtotal();
    const discount = sub * appliedDiscount;
    const discountedSub = sub - discount;
    const cgst = discountedSub * 0.09;
    const sgst = discountedSub * 0.09;
    const total = discountedSub + cgst + sgst;
    return {
      subtotal: sub,
      discount,
      cgst,
      sgst,
      total
    };
  };

  const handleCheckoutClick = async () => {
    if (!user) {
      navigate('/portal/login');
      return;
    }
    
    // Call backend API to register order & invoice
    const totals = getTotals();
    const orderRef = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setCreatedOrderRef(orderRef);

    try {
      const token = localStorage.getItem('webecho_token');
      const res = await fetch(apiUrl('/api/whmcs/payment/razorpay/create-order/'), {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount: totals.total,
          items: cartItems
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCreatedOrderRef(data.order_id);
      }
    } catch (e) {
      // offline simulation mode will fallback to local reference
    }
    
    setShowRazorpay(true);
  };

  const handlePaymentSuccess = async (paymentId: string, signature: string) => {
    setShowRazorpay(false);
    
    // Send verify call to backend API
    try {
      const token = localStorage.getItem('webecho_token');
      await fetch(apiUrl('/api/whmcs/payment/razorpay/verify/'), {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          order_id: createdOrderRef,
          payment_id: paymentId,
          signature: signature,
          items: cartItems
        })
      });
    } catch (err) {
      // offline simulation handles logs
    }

    onClearCart();
    navigate('/portal/dashboard');
  };

  const handlePaymentFailure = (reason: string) => {
    setShowRazorpay(false);
    alert(`Payment failed: ${reason}`);
  };

  const { subtotal, discount, cgst, sgst, total } = getTotals();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-12">
      
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
          <ShoppingCart className="w-8 h-8 text-brand-blue" />
          Shopping Cart
        </h1>
        <span className="text-xs text-gray-500 font-semibold">{cartItems.length} items selected</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 rounded-2xl glass-panel border border-white/5 space-y-4">
          <ShoppingCart className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-base font-bold text-gray-400">Your basket is empty</h3>
          <p className="text-xs text-gray-500">Go to our hosting service sections or domain search bar to select products.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between flex-wrap gap-4"
              >
                <div>
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <span className="text-[10px] text-gray-500">{item.details}</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-extrabold text-brand-blue font-mono">₹{item.price}</span>
                  <button 
                    onClick={() => onRemoveFromCart(item.id)}
                    className="p-2 rounded text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary & Coupon Panel */}
          <div className="space-y-6">
            
            {/* Coupon Promo code input */}
            <div className="rounded-2xl glass-panel p-5 border border-white/5 space-y-3">
              <span className="text-[10px] uppercase font-bold text-white tracking-widest flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-brand-blue" />
                Promo Code
              </span>
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input 
                  type="text" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="WELCOME20"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-brand-blue text-white" 
                />
                <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">Apply</button>
              </form>
              {couponMsg && (
                <p className="text-[10px] text-brand-blue font-semibold">{couponMsg}</p>
              )}
            </div>

            {/* Calculations Card */}
            <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4 bg-gradient-to-br from-brand-purple/5 to-transparent">
              <h3 className="text-xs uppercase font-bold text-white tracking-wider border-b border-white/5 pb-2">Order Summary</h3>
              
              <div className="space-y-2 text-xs text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono">₹{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Discount:</span>
                    <span className="font-mono">-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-500 text-[10px]">
                  <span>CGST (9%):</span>
                  <span className="font-mono">₹{cgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-[10px]">
                  <span>SGST (9%):</span>
                  <span className="font-mono">₹{sgst.toFixed(2)}</span>
                </div>
                <hr className="border-white/5" />
                <div className="flex justify-between text-sm font-extrabold text-white">
                  <span>Total Amount (INR):</span>
                  <span className="font-mono text-brand-blue">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-indigo font-bold text-sm text-[#030014] hover:shadow-lg hover:shadow-brand-blue/20 transition-all flex items-center justify-center gap-1.5"
              >
                <CreditCard className="w-4 h-4" />
                Secure Checkout via Razorpay
              </button>

              <div className="flex items-center gap-1 text-[9px] text-gray-500 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>128-bit SHA Encrypted Checkout</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Payment Overlay Modal */}
      {showRazorpay && (
        <RazorpayModal
          amount={total}
          orderId={createdOrderRef}
          email={user?.email || 'test@client.com'}
          phone={user?.phone || '9876543210'}
          onSuccess={handlePaymentSuccess}
          onFailure={handlePaymentFailure}
          onClose={() => setShowRazorpay(false)}
        />
      )}

    </div>
  );
}
