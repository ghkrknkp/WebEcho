import React, { useState } from 'react';
import { Globe, Shield, Activity, HardDrive, Compass, Wifi } from 'lucide-react';

export default function DataCenters() {
  const [selectedNode, setSelectedNode] = useState<string>('HYD-1');
  const [pinging, setPinging] = useState(false);
  const [pingResult, setPingResult] = useState<number | null>(null);

  const centers = [
    {
      id: 'HYD-1',
      name: 'Hyderabad Central (HYD-1)',
      city: 'Hyderabad, India',
      coordinates: '17.3850° N, 78.4867° E',
      status: 'Active',
      backbone: '100 Gbps Dark Fiber link',
      ddos: '2.5 Tbps Deflection Protection',
      tier: 'Tier IV Certified Facility',
      lat: 56, // Percentages for map overlay placement
      lng: 68
    },
    {
      id: 'BOM-2',
      name: 'Mumbai Coastal Node (BOM-2)',
      city: 'Mumbai, India',
      coordinates: '19.0760° N, 72.8777° E',
      status: 'Active',
      backbone: '80 Gbps Redundant Subsea cable link',
      ddos: '2.0 Tbps Protection',
      tier: 'Tier III Certified Facility',
      lat: 59,
      lng: 66
    },
    {
      id: 'SIN-1',
      name: 'Singapore Gateway (SIN-1)',
      city: 'Changi East, Singapore',
      coordinates: '1.3521° N, 103.8198° E',
      status: 'Active',
      backbone: '200 Gbps Dual-Route backbone',
      ddos: '4.0 Tbps Protection',
      tier: 'Tier IV Certified Facility',
      lat: 67,
      lng: 74
    },
    {
      id: 'FRA-3',
      name: 'Frankfurt Core Hub (FRA-3)',
      city: 'Frankfurt, Germany',
      coordinates: '50.1109° N, 8.6821° E',
      status: 'Active',
      backbone: '150 Gbps Terrestrial fiber grid',
      ddos: '3.0 Tbps Protection',
      tier: 'Tier IV Certified Facility',
      lat: 38,
      lng: 48
    },
    {
      id: 'NYC-4',
      name: 'New York East Grid (NYC-4)',
      city: 'New Jersey, USA',
      coordinates: '40.7128° N, 74.0060° W',
      status: 'Active',
      backbone: '120 Gbps Transatlantic redundant grid',
      ddos: '2.5 Tbps Protection',
      tier: 'Tier III Certified Facility',
      lat: 41,
      lng: 28
    },
    {
      id: 'LND-1',
      name: 'London Metro Hub (LND-1)',
      city: 'Slough, United Kingdom',
      coordinates: '51.5074° N, 0.1278° W',
      status: 'Active',
      backbone: '100 Gbps Regional loop network',
      ddos: '2.0 Tbps Protection',
      tier: 'Tier IV Certified Facility',
      lat: 35,
      lng: 44
    },
    {
      id: 'TYO-2',
      name: 'Tokyo Bay Node (TYO-2)',
      city: 'Koto-ku, Tokyo, Japan',
      coordinates: '35.6762° N, 139.6503° E',
      status: 'Active',
      backbone: '100 Gbps Transpacific low-latency route',
      ddos: '2.5 Tbps Protection',
      tier: 'Tier III Certified Facility',
      lat: 44,
      lng: 83
    }
  ];

  const handleTestLatency = () => {
    setPinging(true);
    setPingResult(null);
    setTimeout(() => {
      setPinging(false);
      // Simulate lower latency for Indian hubs and reasonable times for international centers
      const baseLatencies: Record<string, number> = {
        'HYD-1': 14,
        'BOM-2': 28,
        'SIN-1': 54,
        'FRA-3': 122,
        'NYC-4': 240,
        'LND-1': 145,
        'TYO-2': 98
      };
      const base = baseLatencies[selectedNode] || 80;
      const variation = Math.floor(Math.random() * 8) - 4;
      setPingResult(base + variation);
    }, 1200);
  };

  const activeCenter = centers.find(c => c.id === selectedNode) || centers[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-16">
      {/* Page Title */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">WebEcho Enterprise Grid</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">Global Data Centers</h1>
        <p className="text-sm text-gray-400">Deploy your apps on a low-latency network with 140+ edge-datacenter structures and high-speed transit pathways.</p>
      </div>

      {/* Map and Detail Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        
        {/* Visual Map Column */}
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6 relative aspect-video flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05),transparent_70%)] pointer-events-none" />

            {/* Map title block */}
            <div className="flex justify-between items-center z-10">
              <span className="text-[10px] font-mono text-brand-blue font-bold tracking-widest uppercase flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 animate-spin" /> Grid Control Visual Map
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-bold">All Nodes Online</span>
            </div>

            {/* World Map SVG Silhouette */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-25 p-12">
              <svg className="w-full h-full text-slate-800" viewBox="0 0 1000 500" fill="currentColor">
                {/* Simplified continent shapes for mapping */}
                <path d="M150,150 L200,120 L250,130 L300,200 L320,250 L280,350 L240,420 L200,450 L180,400 L160,300 Z" /> {/* Americas */}
                <path d="M400,100 L450,80 L520,120 L550,200 L530,280 L480,350 L420,380 L380,300 Z" /> {/* Europe & Africa */}
                <path d="M530,120 L650,80 L800,100 L850,220 L780,300 L700,320 L580,280 L550,220 Z" /> {/* Asia */}
                <path d="M720,350 L780,330 L840,360 L800,420 L740,430 Z" /> {/* Australia */}
              </svg>
            </div>

            {/* Interactive Pins on Map */}
            <div className="absolute inset-0 z-10">
              {centers.map(c => (
                <button
                  key={c.id}
                  onClick={() => { setSelectedNode(c.id); setPingResult(null); }}
                  style={{ top: `${c.lat}%`, left: `${c.lng}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group"
                >
                  {/* Outer pulse */}
                  <span className={`absolute inset-0 rounded-full w-5 h-5 -m-1.5 animate-ping opacity-60 ${selectedNode === c.id ? 'bg-brand-blue' : 'bg-white/30'}`} />
                  
                  {/* Central Dot */}
                  <span className={`relative block rounded-full w-2 h-2 border ${selectedNode === c.id ? 'bg-brand-blue border-white w-3 h-3 -m-0.5' : 'bg-white border-brand-blue'}`} />
                  
                  {/* Hover tooltip label */}
                  <span className="absolute left-1/2 -translate-x-1/2 top-4 bg-slate-900 border border-white/10 rounded px-1.5 py-0.5 text-[8px] font-bold text-white tracking-wide opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                    {c.city}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-end z-10 text-[9px] text-gray-500">
              <span>Projection: Equirectangular</span>
              <span>Coordinates relative to UTC time grid</span>
            </div>
          </div>

          {/* Interactive Latency Test */}
          <div className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4 bg-gradient-to-br from-indigo-950/20 to-transparent">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Wifi className="w-4 h-4 text-brand-blue" />
              Network Ping & Latency Simulator
            </h3>
            <p className="text-xs text-gray-400">Test latency pathways directly from your browser to our custom server stacks. Select a datacenter and run the check.</p>
            
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <select
                value={selectedNode}
                onChange={(e) => { setSelectedNode(e.target.value); setPingResult(null); }}
                className="bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-brand-blue text-white"
              >
                {centers.map(c => (
                  <option key={c.id} value={c.id} className="bg-slate-950 text-white">{c.name}</option>
                ))}
              </select>

              <button
                onClick={handleTestLatency}
                disabled={pinging}
                className="px-5 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white disabled:bg-indigo-600/30 disabled:text-gray-500 flex items-center gap-1.5 transition-colors"
              >
                {pinging ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Pinging Node...
                  </>
                ) : 'Run Ping Test'}
              </button>

              {pingResult !== null && (
                <div className="text-xs">
                  <span className="text-gray-400">RTT Latency:</span>{' '}
                  <strong className={`font-mono text-sm ${pingResult < 50 ? 'text-emerald-400' : pingResult < 150 ? 'text-brand-blue' : 'text-yellow-500'}`}>
                    {pingResult} ms
                  </strong>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Selected Data Center Details Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl glass-panel p-6 border border-white/10 space-y-6 bg-gradient-to-b from-[#141235]/40 to-transparent">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider">Active Location Details</span>
              <h2 className="text-2xl font-extrabold text-white mt-1">{activeCenter.name}</h2>
              <p className="text-xs text-gray-400 mt-2">{activeCenter.city}</p>
            </div>

            <hr className="border-white/5" />

            <div className="space-y-4 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Geo Coordinates</span>
                  <span className="font-mono text-white mt-0.5 block">{activeCenter.coordinates}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Wifi className="w-4 h-4 text-brand-purple mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Port Uplink Backbone</span>
                  <span className="text-white mt-0.5 block">{activeCenter.backbone}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-brand-pink mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">DDoS Shield Capacity</span>
                  <span className="text-white mt-0.5 block">{activeCenter.ddos}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Activity className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Tier Standard Compliance</span>
                  <span className="text-white mt-0.5 block">{activeCenter.tier}</span>
                </div>
              </div>
            </div>

            <hr className="border-white/5" />

            <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/10 p-4 space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide">Status: Active</h4>
              <p className="text-[10px] text-gray-400 leading-relaxed">This cluster reports healthy parameters. VPS instances, bare-metal server allocations, and DNS mapping are currently operational on this grid node.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
