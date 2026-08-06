import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Server, Globe, FileText, AlertOctagon, HelpCircle, Plus, Send, User, ChevronRight } from 'lucide-react';
import { apiUrl } from '../../lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    activeServices: 1,
    activeDomains: 1,
    unpaidInvoices: 0,
    openTickets: 0
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Attempt to hit DRF WHMCS mock client dashboard stats, fallback locally
    const getDashboardStats = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('webecho_token');
        const res = await fetch(apiUrl('/api/whmcs/client/dashboard/'), {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
        }
      } catch (err) {
        // Fallback already preloaded
      } finally {
        setLoading(false);
      }
    };
    getDashboardStats();
  }, []);

  const quickLinks = [
    { name: 'Register Domain', path: '/domains/register', icon: Globe, color: 'text-brand-blue' },
    { name: 'Order Hosting', path: '/hosting/shared', icon: Server, color: 'text-brand-purple' },
    { name: 'Open Ticket', path: '/portal/tickets', icon: HelpCircle, color: 'text-brand-pink' },
    { name: 'Billing Invoices', path: '/portal/invoices', icon: FileText, color: 'text-yellow-500' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-8">
      
      {/* Welcome header */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-white/5 pb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">WebEcho Client Console</span>
          <h1 className="text-3xl font-extrabold text-white">Dashboard Overview</h1>
        </div>
        <div className="flex gap-2">
          <Link 
            to="/hosting/shared" 
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-white hover:text-[#030014] transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            Buy Service
          </Link>
        </div>
      </div>

      {/* Stats Cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Services', val: stats.activeServices, path: '/portal/services', icon: Server, color: 'from-brand-blue to-indigo-500' },
          { label: 'Registered Domains', val: stats.activeDomains, path: '/portal/services', icon: Globe, color: 'from-brand-indigo to-brand-purple' },
          { label: 'Unpaid Invoices', val: stats.unpaidInvoices, path: '/portal/invoices', icon: FileText, color: 'from-brand-pink to-red-500' },
          { label: 'Open Help Tickets', val: stats.openTickets, path: '/portal/tickets', icon: AlertOctagon, color: 'from-yellow-500 to-orange-500' }
        ].map(card => {
          const Icon = card.icon;
          return (
            <Link 
              key={card.label} 
              to={card.path} 
              className="p-5 rounded-2xl glass-panel glass-panel-hover card-shine space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-400">{card.label}</span>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color} text-white`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{card.val}</h3>
            </Link>
          );
        })}
      </div>

      {/* Quick Links actions grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Actions */}
        <div className="lg:col-span-2 rounded-2xl glass-panel p-6 card-shine space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-3">Quick Server Configurations</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickLinks.map(lk => {
              const Icon = lk.icon;
              return (
                <Link 
                  key={lk.name} 
                  to={lk.path} 
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 text-center transition-all border border-white/5 space-y-2.5"
                >
                  <Icon className={`w-6 h-6 mx-auto ${lk.color}`} />
                  <span className="text-xs font-bold text-gray-300 block">{lk.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Server status summaries */}
        <div className="rounded-2xl glass-panel p-6 card-shine space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-3">Infrastructure Status</h3>
          <ul className="space-y-3 text-xs">
            <li className="flex items-center justify-between">
              <span className="text-gray-400">Hyderabad (HYD-1) Node</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider text-[9px]">Operational</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-gray-400">Mumbai (BOM-2) Node</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider text-[9px]">Operational</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-gray-400">Singapore (SIN-1) Node</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider text-[9px]">Operational</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-gray-400">Global DNS Registers</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider text-[9px]">Operational</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  );
}
