import React from 'react';
import { ShieldCheck, Zap, Server, RefreshCw, Cpu, Database, Award, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WhyWebEcho() {
  const navigate = useNavigate();

  const valueProps = [
    {
      icon: Award,
      title: '99.99% SLA Uptime Guarantee',
      desc: 'Our hosting networks operate with triple-redundant carrier uplinks and automatic failover configurations, giving you absolute business continuity.',
      color: 'text-brand-blue'
    },
    {
      icon: Zap,
      title: 'Ultra-Fast NVMe Storage',
      desc: 'All virtual machines and database grids run on enterprise PCIe Gen 4 SSD-NVMe arrays, yielding up to 10x faster response rates than legacy systems.',
      color: 'text-brand-purple'
    },
    {
      icon: ShieldCheck,
      title: 'Advanced Core Security Shield',
      desc: 'Every account is protected with dedicated hardware firewalls, real-time DDoS deflected grids, and secure JWT-token client validations.',
      color: 'text-brand-pink'
    },
    {
      icon: RefreshCw,
      title: 'Seamless WHMCS API Integration',
      desc: 'Automated billing, invoicing, instant domain updates, and server creation tasks are synchronized instantly with WHMCS servers.',
      color: 'text-emerald-400'
    },
    {
      icon: Cpu,
      title: 'KVM Virtualization Controls',
      desc: 'Enjoy complete kernel root level shell access. Start, stop, or reboot servers directly from your active services dashboard control console.',
      color: 'text-yellow-500'
    },
    {
      icon: Database,
      title: 'Global High-Speed Transit Nodes',
      desc: 'With 140+ edge-datacenter structures and multiple global fiber carriers, we guarantee low-latency routing for global customer sessions.',
      color: 'text-cyan-400'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-16">
      {/* Title */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">WebEcho Architecture</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">Why Choose WebEcho?</h1>
        <p className="text-sm text-gray-400">We combine high-performance bare-metal clusters with managed cloud simplicity. Discover the WebEcho differences.</p>
      </div>

      {/* Grid of features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {valueProps.map((vp) => {
          const Icon = vp.icon;
          return (
            <div key={vp.title} className="p-6 rounded-2xl glass-panel card-shine space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="p-3 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${vp.color}`} />
                </div>
                <h3 className="text-base font-bold text-white">{vp.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{vp.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Architectural deep-dive section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white/[0.01] border-y border-white/5 py-16">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-pink/10 border border-brand-pink/20 text-xs font-bold text-brand-pink tracking-wide">
            ENTERPRISE DEPLOYMENTS
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
            High Availability Redundancy
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            Standard VPS environments suffer from single-point-of-failure storage arrays. WebEcho changes that. By deploying Ceph-based distributed block storage grids, your server data is actively replicated across multiple nodes. If a hardware failure occurs, your virtual machine is re-allocated to a running server node in under 3 seconds.
          </p>
          <ul className="space-y-2 text-xs text-gray-300">
            <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Hot-swappable virtualization resources</li>
            <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> BGP automated network route switching</li>
            <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Tier IV datacenter power-feed structures</li>
          </ul>
        </div>
        
        {/* Interactive block graph */}
        <div className="rounded-2xl border border-white/10 p-6 space-y-6 bg-slate-950/60 shadow-2xl font-mono text-[10px]">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider font-sans">Distributed Cluster Health</h4>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-gray-500 mb-1">
                <span>Active CPU Clusters</span>
                <span className="text-brand-blue">98.5% capacity</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-brand-blue rounded-full" style={{ width: '98.5%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-gray-500 mb-1">
                <span>Storage Sync Status (Ceph)</span>
                <span className="text-brand-purple">Synchronized (3x replica)</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-brand-purple rounded-full" style={{ width: '100%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-gray-500 mb-1">
                <span>Network Uplink through transit</span>
                <span className="text-brand-pink">Healthy (400 Gbps total backbones)</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-brand-pink rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
          </div>

          <div className="border border-white/5 p-3 rounded-lg bg-black/40 text-gray-400">
            <span className="text-emerald-400 font-bold block mb-1">System Audit Logs</span>
            <p>✔ Checking Hyderabad Node-01 redundancy... Passed.</p>
            <p>✔ Synchronizing Mumbai Node-02 file blocks... Done.</p>
            <p>✔ Cluster status: 0 issues, 100% network transit capacity available.</p>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <div className="text-center py-12 space-y-4">
        <h3 className="text-xl font-bold text-white">Ready to deploy your next application?</h3>
        <p className="text-xs text-gray-400 max-w-md mx-auto">Get online in under 5 minutes with our instant WHMCS synchronization dashboard.</p>
        <button
          onClick={() => navigate('/domains/register')}
          className="mt-4 px-6 py-3 rounded-xl bg-brand-blue text-[#030014] font-bold text-xs hover:shadow-lg hover:shadow-brand-blue/20 transition-all flex items-center justify-center gap-1.5 mx-auto"
        >
          Check Domain Availability
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
