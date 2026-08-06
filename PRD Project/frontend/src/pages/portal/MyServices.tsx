import React, { useState, useEffect } from 'react';
import { Server, Terminal, Play, Square, RefreshCw, Copy, Check, ShieldAlert, Cpu, Loader2 } from 'lucide-react';
import { apiUrl } from '../../lib/api';

export default function MyServices() {
  const [activeTab, setActiveTab] = useState<'hosting' | 'domains'>('hosting');
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [vmStatus, setVmStatus] = useState<'running' | 'stopped' | 'rebooting'>('running');
  const [consoleLog, setConsoleLog] = useState<string[]>([
    '[system] virtual machine initialization complete.',
    '[system] starting nginx web server... done.',
    '[system] listening on port 80 & 443.'
  ]);
  const [copiedText, setCopiedText] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [domains, setDomains] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Bandwidth Mock Chart coordinates
  const bandwidthPoints = [10, 25, 15, 45, 30, 75, 40, 85, 55, 90, 60, 95];

  const fallbackServices = [
    {
      id: 'srv_1',
      name: 'VPS 2 (Enhanced)',
      ip: '103.45.210.12',
      status: 'Active',
      type: 'vps',
      cores: '2 Cores',
      ram: '4 GB RAM',
      storage: '80 GB NVMe',
      password: 'wp_SecurePass_2026',
      expiry: 'July 31, 2027'
    }
  ];

  const fallbackDomains = [
    {
      id: 'dom_1',
      name: 'mybrand.com',
      status: 'Active',
      nameservers: ['ns1.webecho.com', 'ns2.webecho.com'],
      expiry: 'July 28, 2027',
      privacy: 'Enabled'
    }
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const token = localStorage.getItem('webecho_token');
        const res = await fetch(apiUrl('/api/whmcs/client/services/'), {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          // Fallback to static mock data if database is empty
          setServices(data.hosting && data.hosting.length > 0 ? data.hosting : fallbackServices);
          setDomains(data.domains && data.domains.length > 0 ? data.domains : fallbackDomains);
        } else {
          setServices(fallbackServices);
          setDomains(fallbackDomains);
        }
      } catch (err) {
        setServices(fallbackServices);
        setDomains(fallbackDomains);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 flex items-center justify-center min-h-[50vh]">
        <div className="text-center space-y-3">
          <Loader2 className="w-10 h-10 animate-spin text-brand-blue mx-auto" />
          <p className="text-xs text-gray-500 font-mono">Querying infrastructure state...</p>
        </div>
      </div>
    );
  }

  const handleCopy = (txt: string) => {
    navigator.clipboard.writeText(txt);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 1500);
  };

  const handleVmAction = (action: 'start' | 'stop' | 'reboot') => {
    if (action === 'reboot') {
      setVmStatus('rebooting');
      setConsoleLog(prev => [...prev, `[action] reboot triggered by user session.`]);
      setTimeout(() => {
        setVmStatus('running');
        setConsoleLog(prev => [...prev, `[system] virtual machine reboot complete. Nginx server online.`]);
      }, 3000);
    } else if (action === 'stop') {
      setVmStatus('stopped');
      setConsoleLog(prev => [...prev, `[action] ACPI shutdown signal dispatched.`]);
    } else if (action === 'start') {
      setVmStatus('running');
      setConsoleLog(prev => [...prev, `[action] boot signal dispatched. OS starting...`]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-8">
      
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">Active Infrastructure</span>
          <h1 className="text-3xl font-extrabold text-white">My Services & Domains</h1>
        </div>

        <div className="flex bg-[#141235] p-1 rounded-lg border border-white/5">
          <button
            onClick={() => { setActiveTab('hosting'); setSelectedService(null); }}
            className={`px-5 py-2 text-xs font-semibold rounded-md transition-colors ${activeTab === 'hosting' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Hosting Plans
          </button>
          <button
            onClick={() => { setActiveTab('domains'); setSelectedService(null); }}
            className={`px-5 py-2 text-xs font-semibold rounded-md transition-colors ${activeTab === 'domains' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Domains
          </button>
        </div>
      </div>

      {activeTab === 'hosting' ? (
        /* ================= HOSTING & VPS SERVICES ================= */
        selectedService ? (
          /* Server Console Manager Detail view */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <button 
                onClick={() => setSelectedService(null)}
                className="text-xs text-brand-blue hover:text-white transition-colors"
              >
                ← Back to active services
              </button>

              {/* Console dashboard card */}
              <div className="rounded-2xl glass-panel p-6 card-shine space-y-6 bg-gradient-to-br from-brand-purple/5 to-transparent">
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">{selectedService.name}</h2>
                    <span className="text-xs text-gray-500 font-mono">IP address: {selectedService.ip}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${vmStatus === 'running' ? 'bg-emerald-500 animate-pulse' : vmStatus === 'rebooting' ? 'bg-yellow-500 animate-spin' : 'bg-red-500'}`} />
                    <span className="text-xs font-semibold uppercase text-gray-300">{vmStatus}</span>
                  </div>
                </div>

                {/* Quick actions for VM control */}
                <div className="grid grid-cols-3 gap-4 border-y border-white/5 py-4">
                  <button 
                    disabled={vmStatus === 'running' || vmStatus === 'rebooting'}
                    onClick={() => handleVmAction('start')}
                    className="py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Power On
                  </button>
                  <button 
                    disabled={vmStatus === 'stopped' || vmStatus === 'rebooting'}
                    onClick={() => handleVmAction('stop')}
                    className="py-2.5 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Square className="w-3.5 h-3.5" />
                    Shutdown
                  </button>
                  <button 
                    disabled={vmStatus === 'stopped' || vmStatus === 'rebooting'}
                    onClick={() => handleVmAction('reboot')}
                    className="py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reboot VM
                  </button>
                </div>

                {/* Bandwidth Analytics SVG Chart */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider block">Network Bandwidth Traffic (Mb/s)</span>
                  <div className="h-40 w-full bg-black/40 rounded-xl border border-white/5 p-2 relative overflow-hidden">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                      {/* Gradient fill */}
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#7928ca" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Dynamic path */}
                      <path 
                        d={`M 0 100 ${bandwidthPoints.map((val, idx) => `L ${(idx / (bandwidthPoints.length - 1)) * 100} ${100 - val}`).join(' ')} L 100 100 Z`}
                        fill="url(#chartGrad)"
                      />
                      <path 
                        d={bandwidthPoints.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${(idx / (bandwidthPoints.length - 1)) * 100} ${100 - val}`).join(' ')}
                        fill="none"
                        stroke="#00d2ff"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span className="absolute top-2 right-4 text-[9px] font-mono text-gray-500">Live Port feed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Specs & SSH logs */}
            <div className="space-y-6">
              {/* Login credentials */}
              <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
                <h3 className="text-xs uppercase font-bold tracking-wider text-white">Console credentials</h3>
                
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-gray-500 block">Server Hostname</span>
                    <span className="text-white font-mono">webecho-node-hdy-01.thectcagency.com</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">SSH Username</span>
                    <span className="text-white font-mono">root</span>
                  </div>
                  <div className="flex justify-between items-end bg-white/5 p-2 rounded-lg border border-white/5 font-mono">
                    <div>
                      <span className="text-[10px] text-gray-500 block">SSH Password</span>
                      <span className="text-white">{selectedService.password}</span>
                    </div>
                    <button 
                      onClick={() => handleCopy(selectedService.password)}
                      className="p-1 rounded text-gray-400 hover:text-white transition-colors"
                    >
                      {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Console log outputs */}
              <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4 bg-black/40">
                <h3 className="text-xs uppercase font-bold tracking-wider text-white flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-brand-blue" />
                  Kernel logs
                </h3>
                <div className="h-44 overflow-y-auto font-mono text-[9px] text-gray-400 space-y-2 bg-[#05021a] p-3 rounded-lg border border-white/5">
                  {consoleLog.map((log, i) => (
                    <p key={i} className={log.includes('[action]') ? 'text-brand-blue' : log.includes('[system]') ? 'text-gray-500' : 'text-gray-300'}>
                      {log}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Active Hosting listings */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map(srv => (
              <div key={srv.id} className="p-6 rounded-2xl glass-panel relative card-shine space-y-4 flex flex-col justify-between h-56">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{srv.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold">Active</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">IP: {srv.ip}</p>
                  <p className="text-xs text-gray-500 mt-2">Next Billing: {srv.expiry}</p>
                </div>
                <button
                  onClick={() => setSelectedService(srv)}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Manage VM Panel
                </button>
              </div>
            ))}
          </div>
        )
      ) : (
        /* ================= DOMAINS LIST ================= */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {domains.map(dom => (
            <div key={dom.id} className="p-6 rounded-2xl glass-panel relative card-shine space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">{dom.name}</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold">Registered</span>
              </div>
              <div className="space-y-2 text-xs text-gray-300">
                <div className="flex justify-between">
                  <span className="text-gray-500">Nameservers:</span>
                  <span className="font-mono text-[10px]">{dom.nameservers.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">WHOIS Privacy:</span>
                  <span className="text-emerald-400 font-semibold">{dom.privacy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Expiration Date:</span>
                  <span>{dom.expiry}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
