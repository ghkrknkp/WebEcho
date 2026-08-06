import React, { useState } from 'react';
import { Users, FileText, Database, ShieldAlert, Settings, Plus, Trash2, Edit, ChevronRight, BarChart2 } from 'lucide-react';

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'customers' | 'orders' | 'blog' | 'kb'>('analytics');
  
  // Blog / KB form states
  const [blogs, setBlogs] = useState<any[]>([
    { id: 1, title: 'Optimizing Nginx blocks for React SPAs', category: 'Infrastructure', author: 'Sandeep Varma' }
  ]);
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCat, setNewBlogCat] = useState('Infrastructure');

  const [kbs, setKbs] = useState<any[]>([
    { id: 1, title: 'Configuring DNS Name Servers', category: 'Domains', likes: 34 }
  ]);
  const [newKbTitle, setNewKbTitle] = useState('');
  const [newKbCat, setNewKbCat] = useState('Domains');
  const [newKbContent, setNewKbContent] = useState('');

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle) return;
    const blog = {
      id: Date.now(),
      title: newBlogTitle,
      category: newBlogCat,
      author: 'Administrator'
    };
    setBlogs([...blogs, blog]);
    setNewBlogTitle('');
  };

  const handleAddKb = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKbTitle || !newKbContent) return;
    const kb = {
      id: Date.now(),
      title: newKbTitle,
      category: newKbCat,
      content: newKbContent,
      likes: 0
    };
    setKbs([...kbs, kb]);
    setNewKbTitle('');
    setNewKbContent('');
  };

  const handleDeleteBlog = (id: number) => {
    setBlogs(blogs.filter(b => b.id !== id));
  };

  const handleDeleteKb = (id: number) => {
    setKbs(kbs.filter(k => k.id !== id));
  };

  // Mock revenue coordinates for charts
  const revenuePoints = [20, 35, 25, 55, 40, 95, 75];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-8">
      
      {/* Page Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-6 flex-wrap gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-pink">WebEcho Management Node</span>
          <h1 className="text-3xl font-extrabold text-white">Administrator Console</h1>
        </div>

        {/* Console sections toggles */}
        <div className="flex bg-[#141235] p-1 rounded-lg border border-white/5 text-xs font-semibold flex-wrap">
          <button onClick={() => setActiveTab('analytics')} className={`px-4 py-2 rounded-md ${activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}>Analytics</button>
          <button onClick={() => setActiveTab('customers')} className={`px-4 py-2 rounded-md ${activeTab === 'customers' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}>Customers</button>
          <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-md ${activeTab === 'orders' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}>Orders</button>
          <button onClick={() => setActiveTab('blog')} className={`px-4 py-2 rounded-md ${activeTab === 'blog' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}>Blogs</button>
          <button onClick={() => setActiveTab('kb')} className={`px-4 py-2 rounded-md ${activeTab === 'kb' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}>Knowledge Base</button>
        </div>
      </div>

      {activeTab === 'analytics' && (
        /* ================= ANALYTICS MODULE ================= */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Revenue chart widget */}
          <div className="lg:col-span-2 rounded-2xl glass-panel p-6 card-shine space-y-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider">Business Intelligence</span>
              <h3 className="text-lg font-bold text-white mt-1">Monthly Gross Revenue growth (INR)</h3>
            </div>
            
            <div className="h-60 bg-black/40 border border-white/5 rounded-xl p-4 relative">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                <defs>
                  <linearGradient id="adminChart" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7928ca" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00d2ff" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path 
                  d={`M 0 100 ${revenuePoints.map((val, idx) => `L ${(idx / (revenuePoints.length - 1)) * 100} ${100 - val}`).join(' ')} L 100 100 Z`}
                  fill="url(#adminChart)"
                />
                <path 
                  d={revenuePoints.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${(idx / (revenuePoints.length - 1)) * 100} ${100 - val}`).join(' ')}
                  fill="none"
                  stroke="#7928ca"
                  strokeWidth="2"
                />
              </svg>
              <div className="absolute bottom-2 left-4 right-4 flex justify-between text-[9px] font-semibold text-gray-500">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
              </div>
            </div>
          </div>

          {/* Quick stats numbers panel */}
          <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
            <h3 className="text-xs uppercase font-bold tracking-wider text-white">System Statistics Summary</h3>
            <ul className="space-y-4 text-xs font-semibold">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Total Registered Users</span>
                <span className="text-white">124 users</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Active Hosting Subscriptions</span>
                <span className="text-white">86 nodes</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Outstanding Unpaid Invoices</span>
                <span className="text-white">0 invoices</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Resolved Support Tickets</span>
                <span className="text-emerald-400">98.2% rate</span>
              </li>
            </ul>
          </div>

        </div>
      )}

      {activeTab === 'customers' && (
        /* ================= CUSTOMERS MANAGEMENT ================= */
        <div className="rounded-2xl glass-panel p-6 border border-white/5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider text-[9px] pb-3">
                <th className="pb-3">Customer name</th>
                <th className="pb-3">Email address</th>
                <th className="pb-3">Company profile</th>
                <th className="pb-3">Tax registration (GSTIN)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300">
              <tr>
                <td className="py-3 font-bold text-white">John Doe</td>
                <td className="py-3">john.doe@devcorp.com</td>
                <td className="py-3">DevCorp Solutions</td>
                <td className="py-3 font-mono">36AAAAC1234A1Z1</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'orders' && (
        /* ================= ORDERS CONFIGURATION ================= */
        <div className="rounded-2xl glass-panel p-6 border border-white/5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-gray-500 font-bold uppercase tracking-wider text-[9px] pb-3">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Service ordered</th>
                <th className="pb-3">Gross Subtotal</th>
                <th className="pb-3">Status indicator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300">
              <tr>
                <td className="py-3 font-mono font-bold text-white">ORD-591024</td>
                <td className="py-3">VPS 2 (Enhanced) - 1 Month</td>
                <td className="py-3 font-mono">₹1060.82</td>
                <td className="py-3">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider">Paid / Provisioned</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'blog' && (
        /* ================= BLOG MANAGEMENT ================= */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Creator Form */}
          <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-wider border-b border-white/5 pb-2">Publish New Blog</h3>
            <form onSubmit={handleAddBlog} className="space-y-4 text-xs font-semibold text-gray-400">
              <div>
                <label className="block mb-1">Post Title</label>
                <input 
                  type="text" 
                  value={newBlogTitle}
                  onChange={(e) => setNewBlogTitle(e.target.value)}
                  placeholder="Optimizing cloud instances..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-brand-blue" 
                />
              </div>
              <div>
                <label className="block mb-1">Category Group</label>
                <select 
                  value={newBlogCat}
                  onChange={(e) => setNewBlogCat(e.target.value)}
                  className="w-full bg-[#141235] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Security">Security</option>
                  <option value="Development">Development</option>
                </select>
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">Publish Article</button>
            </form>
          </div>

          {/* List display */}
          <div className="lg:col-span-2 rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-wider">Published Articles</h3>
            <div className="space-y-2">
              {blogs.map(b => (
                <div key={b.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{b.title}</h4>
                    <span className="text-[9px] text-gray-500 font-semibold">{b.category} • Author: {b.author}</span>
                  </div>
                  <button onClick={() => handleDeleteBlog(b.id)} className="p-1 rounded hover:bg-red-500/10 text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {activeTab === 'kb' && (
        /* ================= KNOWLEDGE BASE MANAGEMENT ================= */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Creator Form */}
          <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-wider border-b border-white/5 pb-2">Publish KB Entry</h3>
            <form onSubmit={handleAddKb} className="space-y-4 text-xs font-semibold text-gray-400">
              <div>
                <label className="block mb-1">Article Title</label>
                <input 
                  type="text" 
                  value={newKbTitle}
                  onChange={(e) => setNewKbTitle(e.target.value)}
                  placeholder="Configuring domain settings..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-brand-blue" 
                />
              </div>
              <div>
                <label className="block mb-1">Category Group</label>
                <select 
                  value={newKbCat}
                  onChange={(e) => setNewKbCat(e.target.value)}
                  className="w-full bg-[#141235] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="Domains">Domains</option>
                  <option value="VPS Hosting">VPS Hosting</option>
                  <option value="Security">Security</option>
                </select>
              </div>
              <div>
                <label className="block mb-1">Article Content</label>
                <textarea 
                  rows={4}
                  value={newKbContent}
                  onChange={(e) => setNewKbContent(e.target.value)}
                  placeholder="Type troubleshooting instructions..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-brand-blue resize-none" 
                />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">Publish Guide</button>
            </form>
          </div>

          {/* List display */}
          <div className="lg:col-span-2 rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
            <h3 className="text-xs uppercase font-bold text-white tracking-wider">Solutions Base Guides</h3>
            <div className="space-y-2">
              {kbs.map(k => (
                <div key={k.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{k.title}</h4>
                    <span className="text-[9px] text-gray-500 font-semibold">{k.category} • Likes: {k.likes}</span>
                  </div>
                  <button onClick={() => handleDeleteKb(k.id)} className="p-1 rounded hover:bg-red-500/10 text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
