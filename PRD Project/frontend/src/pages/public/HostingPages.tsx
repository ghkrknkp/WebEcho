import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Shield, Cpu, HardDrive, Network, Check, ArrowRight, Activity, Zap } from 'lucide-react';

interface HostingPagesProps {
  onAddToCart: (item: { id: string; name: string; price: number; type: string; details: string }) => void;
}

export default function HostingPages({ onAddToCart }: HostingPagesProps) {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  // VPS Slider State
  const [vpsIndex, setVpsIndex] = useState(0);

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

  const vpsPlans = [
    { id: 'vps1', name: 'VPS 1 (Standard)', price: 499, ram: '2 GB', cores: '1 Core', storage: '40 GB NVMe', bandwidth: '1 TB', type: 'vps', details: '1 Core CPU, 2GB RAM, 40GB NVMe' },
    { id: 'vps2', name: 'VPS 2 (Enhanced)', price: 899, ram: '4 GB', cores: '2 Cores', storage: '80 GB NVMe', bandwidth: '2 TB', type: 'vps', details: '2 Cores CPU, 4GB RAM, 80GB NVMe' },
    { id: 'vps3', name: 'VPS 3 (Premium)', price: 1599, ram: '8 GB', cores: '4 Cores', storage: '160 GB NVMe', bandwidth: '4 TB', type: 'vps', details: '4 Cores CPU, 8GB RAM, 160GB NVMe' },
    { id: 'vps4', name: 'VPS 4 (Supreme)', price: 2999, ram: '16 GB', cores: '8 Cores', storage: '320 GB NVMe', bandwidth: '8 TB', type: 'vps', details: '8 Cores CPU, 16GB RAM, 320GB NVMe' }
  ];

  const renderContent = () => {
    switch (type) {
      case 'shared':
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">High Performance Shared Hosting</h1>
              <p className="text-sm text-gray-400">Easy to manage web hosting for websites, portfolios, and small-scale business portals.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { id: 'shared_starter', name: 'Starter Plan', price: 79, desc: 'Great for single blogs', features: ['1 Website', '30 GB SSD Storage', '10,000 Visitors/mo', '1 Email Account', 'Free SSL', 'Weekly Backup'] },
                { id: 'shared_business', name: 'Business Plan', price: 149, desc: 'Ideal for small businesses', features: ['100 Websites', '100 GB SSD Storage', '50,000 Visitors/mo', 'Free Business Email', 'Free SSL & DNS', 'Daily Backups'] },
                { id: 'shared_prof', name: 'Professional Plan', price: 279, desc: 'For growing e-commerce sites', features: ['Unlimited Websites', '200 GB SSD Storage', '100,000 Visitors/mo', 'Free Business Email', 'Free SSL', 'Daily Backups', 'Staging Tools'] },
                { id: 'shared_ent', name: 'Enterprise Plan', price: 499, desc: 'Uncapped web resources', features: ['Unlimited Websites', 'Unlimited NVMe Storage', '250,000 Visitors/mo', 'Unlimited Emails', 'Premium SSL', 'Realtime Backups', 'Priority VIP Support'] }
              ].map((p, idx) => (
                <div key={p.id} className={`p-6 rounded-2xl glass-panel relative card-shine flex flex-col justify-between ${idx === 1 ? 'border-brand-purple bg-brand-purple/5' : ''}`}>
                  {idx === 1 && (
                    <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-brand-purple text-[10px] font-bold text-white tracking-widest uppercase">Popular</span>
                  )}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-white">{p.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">{p.desc}</p>
                    </div>
                    <div className="flex items-baseline">
                      <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                      <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                    </div>
                    <hr className="border-white/5" />
                    <ul className="space-y-3 text-xs text-gray-300">
                      {p.features.map(f => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'shared', details: p.desc })}
                    className="w-full mt-8 py-2.5 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-[#030014] font-bold text-xs transition-all text-white"
                  >
                    Select Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'wordpress':
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">WordPress Optimized Hosting</h1>
              <p className="text-sm text-gray-400">Specially optimized server configurations running LiteSpeed cache and object cache modules for fast load speeds.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { id: 'wp_starter', name: 'WP Starter', price: 149, features: ['1 WP Install', '50 GB NVMe Storage', 'Free WP migration', 'WP CLI & SSH', 'LiteSpeed Cache Plugin', 'Free SSL & domain'] },
                { id: 'wp_business', name: 'WP Business', price: 299, features: ['10 WP Installs', '100 GB NVMe Storage', 'Free automated migration', 'Staging environment', 'Object Cache Redis', 'Daily Cloud Backup'] },
                { id: 'wp_prof', name: 'WP Professional', price: 599, features: ['Unlimited WP Installs', '200 GB NVMe Storage', 'Premium WP themes preloaded', 'Git integration', 'Dedicated IP address', 'Priority WordPress experts Support'] }
              ].map((p, idx) => (
                <div key={p.id} className="p-6 rounded-2xl glass-panel relative card-shine flex flex-col justify-between">
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-brand-blue" />
                      {p.name}
                    </h3>
                    <div className="flex items-baseline">
                      <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                      <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                    </div>
                    <hr className="border-white/5" />
                    <ul className="space-y-3 text-xs text-gray-300">
                      {p.features.map(f => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-blue flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'wordpress', details: p.name })}
                    className="w-full mt-8 py-3 rounded-xl bg-brand-blue text-[#030014] font-bold text-xs hover:shadow-lg hover:shadow-brand-blue/20 transition-all"
                  >
                    Deploy WordPress
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'vps':
        const currentVps = vpsPlans[vpsIndex];
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">High-Performance VPS Servers</h1>
              <p className="text-sm text-gray-400">Deploy virtual machines with dedicated vCPU cores, DDR5 RAM, NVMe fabrics, and root console logs.</p>
            </div>
            
            {/* Interactive Slider Card */}
            <div className="max-w-3xl mx-auto rounded-3xl glass-panel p-8 card-shine space-y-8 bg-gradient-to-br from-brand-purple/5 to-transparent">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider">Custom Configurator</span>
                  <h3 className="text-xl font-bold text-white mt-1">Scale Server Resources</h3>
                </div>
                <div className="flex items-baseline">
                  <span className="text-3xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (currentVps.price * 0.8).toFixed(0) : currentVps.price}</span>
                  <span className="text-sm text-gray-400 ml-1">{labelText}</span>
                </div>
              </div>

              {/* Slider track */}
              <div className="space-y-3">
                <input 
                  type="range" 
                  min="0" 
                  max="3" 
                  value={vpsIndex} 
                  onChange={(e) => setVpsIndex(parseInt(e.target.value))}
                  className="w-full accent-brand-blue cursor-pointer h-2 bg-white/10 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-xs font-semibold text-gray-500">
                  <span>VPS 1</span>
                  <span>VPS 2</span>
                  <span>VPS 3</span>
                  <span>VPS 4</span>
                </div>
              </div>

              {/* Resources details grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/5 text-center">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                  <Cpu className="w-4 h-4 text-brand-blue mx-auto" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">CPU Core count</span>
                  <span className="text-sm font-extrabold text-white">{currentVps.cores}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                  <Activity className="w-4 h-4 text-brand-purple mx-auto" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Dedicated RAM</span>
                  <span className="text-sm font-extrabold text-white">{currentVps.ram}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                  <HardDrive className="w-4 h-4 text-brand-pink mx-auto" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">SSD NVMe Storage</span>
                  <span className="text-sm font-extrabold text-white">{currentVps.storage}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                  <Network className="w-4 h-4 text-emerald-400 mx-auto" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Data Bandwidth</span>
                  <span className="text-sm font-extrabold text-white">{currentVps.bandwidth}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 flex-wrap gap-4 text-xs text-gray-400">
                <ul className="space-y-2">
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> Full Root Shell Access</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> Preinstalled Ubuntu 22.04 / AlmaLinux</li>
                </ul>
                <button
                  onClick={() => handleBuy(currentVps)}
                  className="px-8 py-3 rounded-xl bg-brand-blue text-[#030014] font-bold text-sm hover:shadow-lg hover:shadow-brand-blue/20 transition-all flex items-center gap-2"
                >
                  Configure and Deploy
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'cloud':
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">High Availability Cloud Clusters</h1>
              <p className="text-sm text-gray-400">Run applications on a clustered infrastructure with redundant load balancers and instant failovers.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { id: 'cloud_basic', name: 'Cloud Basic', price: 799, specs: ['3 GB RAM', '2 Cores CPU', '200 GB Storage', 'Free Dedicated IP'] },
                { id: 'cloud_business', name: 'Cloud Business', price: 1599, specs: ['6 GB RAM', '4 Cores CPU', '300 GB Storage', 'Redundant load balancer'] },
                { id: 'cloud_ent', name: 'Cloud Enterprise', price: 2999, specs: ['12 GB RAM', '8 Cores CPU', '500 GB Storage', 'VIP SLA priority & Multi IP'] }
              ].map(p => (
                <div key={p.id} className="p-6 rounded-2xl glass-panel relative card-shine space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">{p.name}</h3>
                    <div className="flex items-baseline mt-2">
                      <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                      <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                    </div>
                  </div>
                  <hr className="border-white/5" />
                  <ul className="space-y-3 text-xs text-gray-300">
                    {p.specs.map(s => (
                      <li key={s} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'cloud', details: p.name })}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-all"
                  >
                    Purchase Cloud Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'dedicated':
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">Bare Metal Dedicated Servers</h1>
              <p className="text-sm text-gray-400">100% dedicated hardware arrays for raw compute requirements without hypervisor virtualization noise.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[
                { id: 'ded_intel', name: 'Intel Dedicated Server', price: 9999, processor: 'Intel Xeon Gold 6226R (16 Cores, 32 Threads)', specs: ['64 GB DDR4 ECC RAM', '2 x 960 GB NVMe Storage SSD', '1 Gbps Unmetered Port', 'Full IPMI / iDRAC Access'] },
                { id: 'ded_amd', name: 'AMD Dedicated Server', price: 14999, processor: 'AMD EPYC 7543 (32 Cores, 64 Threads)', specs: ['128 GB DDR4 ECC RAM', '2 x 1.92 TB NVMe Storage SSD', '10 Gbps High Speed Port', 'Full IPMI Console Access'] }
              ].map(p => (
                <div key={p.id} className="p-8 rounded-2xl glass-panel card-shine flex flex-col justify-between bg-gradient-to-br from-brand-purple/5 to-transparent border-white/10">
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-brand-blue font-bold">Enterprise Grade</span>
                      <h3 className="text-xl font-bold text-white mt-1">{p.name}</h3>
                      <p className="text-xs text-gray-400 mt-2">{p.processor}</p>
                    </div>
                    <div className="flex items-baseline">
                      <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                      <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                    </div>
                    <hr className="border-white/5" />
                    <ul className="space-y-3.5 text-xs text-gray-300">
                      {p.specs.map(s => (
                        <li key={s} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'dedicated', details: p.processor })}
                    className="w-full mt-8 py-3 rounded-xl bg-brand-blue text-[#030014] font-bold text-sm hover:shadow-lg hover:shadow-brand-blue/20 transition-all"
                  >
                    Deploy Hardware Node
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'reseller':
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">Start Your Own Hosting Brand</h1>
              <p className="text-sm text-gray-400">Our Reseller hosting includes free WHMCS licenses and WHM reseller access control panels.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { id: 'res_starter', name: 'Starter Reseller', price: 999, WHM: '25 WHM Accounts', SSD: '250 GB SSD storage', band: '2 TB Bandwidth' },
                { id: 'res_prof', name: 'Professional Reseller', price: 1899, WHM: '50 WHM Accounts', SSD: '500 GB SSD storage', band: '4 TB Bandwidth' },
                { id: 'res_ent', name: 'Enterprise Reseller', price: 2999, WHM: 'Unlimited WHM Accounts', SSD: '1 TB SSD storage', band: '10 TB Bandwidth' }
              ].map(p => (
                <div key={p.id} className="p-6 rounded-2xl glass-panel space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">{p.name}</h3>
                    <div className="flex items-baseline mt-2">
                      <span className="text-2xl font-extrabold text-white">₹{billingPeriod === 'yearly' ? (p.price * 0.8).toFixed(0) : p.price}</span>
                      <span className="text-xs text-gray-400 ml-1">{labelText}</span>
                    </div>
                  </div>
                  <hr className="border-white/5" />
                  <ul className="space-y-3 text-xs text-gray-300">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-brand-blue" />{p.WHM}</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-brand-blue" />{p.SSD}</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-brand-blue" />{p.band}</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-brand-blue" /> Free WHMCS Billing Panel</li>
                  </ul>
                  <button 
                    onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'reseller', details: p.WHM })}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-all"
                  >
                    Select Reseller Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        // Business Email and SSL Certificate plans
        const isEmail = location.pathname.includes('/email');
        
        const emailPlans = [
          { id: 'email_starter', name: 'Starter Email', price: 50, period: '/mo', specs: ['2 GB Storage IMAP/POP', 'Anti-Spam basic engine', 'Webmail client interface'], type: 'email', details: 'Starter email mailbox' },
          { id: 'email_pro', name: 'Corporate Mail Pro', price: 120, period: '/yr', specs: ['10 GB IMAP/POP Mailbox', 'Advanced Anti-Spam protection', 'Custom branding signatures'], type: 'email', details: '10GB corporate mailbox' },
          { id: 'email_ent', name: 'Enterprise Email', price: 250, period: '/mo', specs: ['50 GB Dedicated Storage', 'Premium filter & archival', 'API integration support'], type: 'email', details: 'Enterprise email workspace' }
        ];

        const sslPlans = [
          { id: 'ssl_dv', name: 'DV SSL Certificate', price: 299, period: '/yr', specs: ['Domain Validation standard', 'Issued in under 5 minutes', '99.9% browser compatibility'], type: 'ssl', details: 'Standard DV certificate' },
          { id: 'ssl_ov', name: 'OV SSL Certificate', price: 1499, period: '/yr', specs: ['Organization Validation', 'Requires corporate verification', 'Identity verification warranty'], type: 'ssl', details: 'Business OV certificate' },
          { id: 'ssl_ev', name: 'EV SSL Certificate', price: 4999, period: '/yr', specs: ['Extended Validation trust', 'Green address bar activator', 'Max user confidence rates'], type: 'ssl', details: 'Premium EV certificate' },
          { id: 'ssl_wild', name: 'Wildcard SSL Certificate', price: 999, period: '/yr', specs: ['Wildcard domain protection', 'Protects *.yourdomain.com', 'Unlimited subdomains protection'], type: 'ssl', details: 'Wildcard SSL protection' }
        ];

        return (
          <div className="space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">
                {isEmail ? 'Professional Business Email' : 'Premium SSL Certificates'}
              </h1>
              <p className="text-sm text-gray-400">
                {isEmail ? 'Establish brand authority with custom @yourdomain corporate email boxes.' : 'Protect transaction data and build trust with SHA-256 encrypted browser certificates.'}
              </p>
            </div>

            {isEmail ? (
              /* Email plans grid */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {emailPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-white">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{p.period}</span>
                      </div>
                      <hr className="border-white/5" />
                      <ul className="space-y-3 text-xs text-gray-300">
                        {p.specs.map(s => (
                          <li key={s} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-brand-blue flex-shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button 
                      onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'email', details: p.details })}
                      className="w-full mt-6 py-2.5 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-all"
                    >
                      Configure Now
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              /* SSL plans grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {sslPlans.map(p => (
                  <div key={p.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">{p.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white">₹{p.price}</span>
                        <span className="text-xs text-gray-400 ml-1">{p.period}</span>
                      </div>
                      <hr className="border-white/5" />
                      <ul className="space-y-3 text-xs text-gray-300">
                        {p.specs.map(s => (
                          <li key={s} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button 
                      onClick={() => handleBuy({ id: p.id, name: p.name, price: p.price, type: 'ssl', details: p.details })}
                      className="w-full mt-6 py-2.5 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-all"
                    >
                      Select Certificate
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 pt-28">
      {/* Monthly/Yearly Billing Toggle */}
      {type !== 'email' && type !== 'ssl' && (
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

      {renderContent()}
    </div>
  );
}
