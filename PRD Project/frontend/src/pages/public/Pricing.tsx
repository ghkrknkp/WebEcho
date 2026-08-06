import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ShoppingCart, Tag } from 'lucide-react';

interface PricingProps {
  onAddToCart: (item: { id: string; name: string; price: number; type: string; details: string }) => void;
}

export default function Pricing({ onAddToCart }: PricingProps) {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<'hosting' | 'vps_dedicated' | 'addons'>('hosting');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const discountMultiplier = billingPeriod === 'yearly' ? 0.8 * 12 : 1;
  const labelText = billingPeriod === 'yearly' ? '/yr' : '/mo';

  const handleBuy = (item: { id: string; name: string; price: number; type: string; details: string }) => {
    const finalPrice = item.price * discountMultiplier;
    onAddToCart({
      ...item,
      price: parseFloat(finalPrice.toFixed(2)),
      details: `${item.details} (${billingPeriod})`
    });
    navigate('/cart');
  };

  const sharedPlans = [
    { id: 'shared_starter', name: 'Shared Starter', price: 79, type: 'shared', details: '1 Website, 30GB SSD, Weekly Backup' },
    { id: 'shared_business', name: 'Shared Business', price: 149, type: 'shared', details: '100 Websites, 100GB SSD, Daily Backups' },
    { id: 'shared_prof', name: 'Shared Professional', price: 279, type: 'shared', details: 'Unlimited Websites, 200GB SSD, Daily Backups' },
    { id: 'shared_ent', name: 'Shared Enterprise', price: 499, type: 'shared', details: 'Unlimited Websites, Unlimited NVMe, VIP Support' }
  ];

  const wpPlans = [
    { id: 'wp_starter', name: 'WP Starter', price: 149, type: 'wordpress', details: '1 WP Install, 50GB NVMe, LiteSpeed Cache' },
    { id: 'wp_business', name: 'WP Business', price: 299, type: 'wordpress', details: '10 WP Installs, 100GB NVMe, Redis Object Cache' },
    { id: 'wp_prof', name: 'WP Professional', price: 599, type: 'wordpress', details: 'Unlimited WP, 200GB NVMe, Dedicated IP' }
  ];

  const vpsPlans = [
    { id: 'vps1', name: 'VPS 1 (Standard)', price: 499, type: 'vps', details: '1 Core CPU, 2GB RAM, 40GB NVMe' },
    { id: 'vps2', name: 'VPS 2 (Enhanced)', price: 899, type: 'vps', details: '2 Cores CPU, 4GB RAM, 80GB NVMe' },
    { id: 'vps3', name: 'VPS 3 (Premium)', price: 1599, type: 'vps', details: '4 Cores CPU, 8GB RAM, 160GB NVMe' },
    { id: 'vps4', name: 'VPS 4 (Supreme)', price: 2999, type: 'vps', details: '8 Cores CPU, 16GB RAM, 320GB NVMe' }
  ];

  const cloudPlans = [
    { id: 'cloud_basic', name: 'Cloud Basic', price: 799, type: 'cloud', details: '3GB RAM, 2 Cores CPU, 200GB Storage' },
    { id: 'cloud_business', name: 'Cloud Business', price: 1599, type: 'cloud', details: '6GB RAM, 4 Cores CPU, Redundant Load Balancer' },
    { id: 'cloud_ent', name: 'Cloud Enterprise', price: 2999, type: 'cloud', details: '12GB RAM, 8 Cores CPU, Multi IP Support' }
  ];

  const dedicatedPlans = [
    { id: 'ded_intel', name: 'Intel Dedicated Node', price: 9999, type: 'dedicated', details: '16 Cores Xeon, 64GB DDR4 ECC, 2x960GB NVMe' },
    { id: 'ded_amd', name: 'AMD Dedicated Node', price: 14999, type: 'dedicated', details: '32 Cores EPYC, 128GB DDR4 ECC, 2x1.92TB NVMe' }
  ];

  const resellerPlans = [
    { id: 'res_starter', name: 'Starter Reseller', price: 999, type: 'reseller', details: '25 WHM Accounts, 250GB SSD, Free WHMCS' },
    { id: 'res_prof', name: 'Professional Reseller', price: 1899, type: 'reseller', details: '50 WHM Accounts, 500GB SSD, Free WHMCS' },
    { id: 'res_ent', name: 'Enterprise Reseller', price: 2999, type: 'reseller', details: 'Unlimited WHM, 1TB SSD, Free WHMCS' }
  ];

  // Add-ons always run on /yr billing
  const addonsList = [
    { id: 'email_pro', name: 'Professional Email (Corporate Mail Pro)', price: 120, type: 'email', details: '10 GB IMAP/POP Mailbox, Anti-Spam protection engine', period: '/yr' },
    { id: 'ssl_dv', name: 'DV SSL Certificate', price: 299, type: 'ssl', details: 'Domain Validation, Immediate issuance', period: '/yr' },
    { id: 'ssl_ov', name: 'OV SSL Certificate', price: 1499, type: 'ssl', details: 'Organization Validation, Standard business trust', period: '/yr' },
    { id: 'ssl_ev', name: 'EV SSL Certificate', price: 4999, type: 'ssl', details: 'Extended Validation, Green address bar trust', period: '/yr' },
    { id: 'ssl_wild', name: 'Wildcard SSL Certificate', price: 999, type: 'ssl', details: 'Wildcard Protection (*.yourdomain.com)', period: '/yr' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">WebEcho Service Matrix</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">Transparent Pricing Plans</h1>
        <p className="text-sm text-gray-400">Choose the ideal infrastructure level mapped to your project requirements. Simple upgrades, no contracts.</p>
      </div>

      {/* Tabs and Billing Toggle */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-6">
        <div className="flex bg-[#141235] p-1 rounded-lg border border-white/5">
          {[
            { id: 'hosting', label: 'Hosting Plans' },
            { id: 'vps_dedicated', label: 'VPS & Dedicated' },
            { id: 'addons', label: 'Add-ons & Security' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-5 py-2 text-xs font-semibold rounded-md transition-colors ${activeCategory === tab.id ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeCategory !== 'addons' && (
          <div className="flex justify-center items-center gap-3">
            <span className={`text-xs font-semibold ${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-500'}`}>Monthly Billing</span>
            <button 
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="w-12 h-6 rounded-full bg-white/10 border border-white/10 p-0.5 transition-colors relative flex items-center"
            >
              <div className={`w-5 h-5 rounded-full bg-brand-blue transition-transform absolute ${billingPeriod === 'yearly' ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingPeriod === 'yearly' ? 'text-white' : 'text-gray-500'}`}>
              Yearly Billing
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">20% Off</span>
            </span>
          </div>
        )}
      </div>

      {/* Pricing Grids */}
      <div className="space-y-12">
        {activeCategory === 'hosting' && (
          <>
            {/* Shared Hosting Grid */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white border-l-4 border-brand-blue pl-3">Shared Web Hosting</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {sharedPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                    </div>
                    <button 
                      onClick={() => handleBuy(p)}
                      className="w-full mt-6 py-2 rounded-lg bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Buy Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* WordPress Hosting Grid */}
            <div className="space-y-6 pt-6">
              <h2 className="text-xl font-bold text-white border-l-4 border-brand-purple pl-3">WordPress Optimized Hosting</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
                {wpPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                    </div>
                    <button 
                      onClick={() => handleBuy(p)}
                      className="w-full mt-6 py-2 rounded-lg bg-white/5 hover:bg-brand-purple hover:text-white text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Deploy WP
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeCategory === 'vps_dedicated' && (
          <>
            {/* VPS Hosting Grid */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white border-l-4 border-brand-blue pl-3">VPS Hosting (KVM Architecture)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {vpsPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                    </div>
                    <button 
                      onClick={() => handleBuy(p)}
                      className="w-full mt-6 py-2 rounded-lg bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Configure Node
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Cloud Hosting Grid */}
            <div className="space-y-6 pt-6">
              <h2 className="text-xl font-bold text-white border-l-4 border-brand-purple pl-3">Managed Cloud Hosting</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
                {cloudPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                    </div>
                    <button 
                      onClick={() => handleBuy(p)}
                      className="w-full mt-6 py-2 rounded-lg bg-white/5 hover:bg-brand-purple hover:text-white text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Purchase Cloud
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Dedicated Servers Grid */}
            <div className="space-y-6 pt-6">
              <h2 className="text-xl font-bold text-white border-l-4 border-brand-pink pl-3">Bare-Metal Dedicated Nodes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
                {dedicatedPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                    </div>
                    <button 
                      onClick={() => handleBuy(p)}
                      className="w-full mt-6 py-2.5 rounded-lg bg-brand-blue text-[#030014] font-bold text-xs hover:shadow-lg hover:shadow-brand-blue/20 transition-all flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Deploy Server
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Reseller Hosting */}
            <div className="space-y-6 pt-6">
              <h2 className="text-xl font-bold text-white border-l-4 border-emerald-400 pl-3">Reseller Hosting Packages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
                {resellerPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                    </div>
                    <button 
                      onClick={() => handleBuy(p)}
                      className="w-full mt-6 py-2 rounded-lg bg-white/5 hover:bg-emerald-500 hover:text-[#030014] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Select Reseller
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeCategory === 'addons' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white border-l-4 border-brand-blue pl-3">Add-ons, Email, & Security Certificates</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {addonsList.map(p => (
                <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                    <div className="flex items-baseline">
                      <span className="text-2xl font-extrabold text-white">₹{p.price}</span>
                      <span className="text-xs text-gray-400 ml-1">{p.period}</span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{p.details}</p>
                  </div>
                  <button 
                    onClick={() => {
                      onAddToCart({
                        id: p.id,
                        name: p.name,
                        price: p.price,
                        type: p.type,
                        details: p.details
                      });
                      navigate('/cart');
                    }}
                    className="w-full mt-6 py-2 rounded-lg bg-brand-blue text-[#030014] font-bold text-xs hover:shadow-lg hover:shadow-brand-blue/20 transition-all flex items-center justify-center gap-1"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Feature comparison badge */}
      <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center justify-between flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-brand-blue" />
          <span className="text-gray-300 font-medium">Buying multiple domains or enterprise servers? Contact sales for bulk custom discounts.</span>
        </div>
        <button 
          onClick={() => navigate('/contact')}
          className="text-brand-blue hover:text-white font-bold transition-colors"
        >
          Talk to sales →
        </button>
      </div>
    </div>
  );
}
