import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Globe, Check, Plus, ShoppingCart, HelpCircle, Loader2 } from 'lucide-react';
import { apiUrl } from '../../lib/api';

interface DomainRegistrationProps {
  onAddToCart: (item: { id: string; name: string; price: number; type: string; details: string }) => void;
}

export default function DomainRegistration({ onAddToCart }: DomainRegistrationProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  
  // Transfer state
  const [transferDomain, setTransferDomain] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [transferMsg, setTransferMsg] = useState('');

  const extensions = [
    { ext: '.com', price: 699, available: true },
    { ext: '.in', price: 399, available: true },
    { ext: '.org', price: 799, available: true },
    { ext: '.net', price: 699, available: false },
    { ext: '.co', price: 599, available: true },
    { ext: '.io', price: 1999, available: true },
    { ext: '.xyz', price: 99, available: true },
    { ext: '.ai', price: 3499, available: true }
  ];

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      triggerSearch(q);
    }
  }, [searchParams]);

  const triggerSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    setSearched(true);

    // Call backend API if running, else simulate locally
    try {
      const cleanName = searchTerm.replace(/^(https?:\/\/)?(www\.)?/, '').split('.')[0];
      const res = await fetch(apiUrl(`/api/whmcs/domains/search/?domain=${cleanName}`));
      if (res.ok) {
        const data = await res.json();
        setResults(data.results);
      } else {
        throw new Error('Backend offline');
      }
    } catch (e) {
      // Offline local simulation fallback
      setTimeout(() => {
        const cleanName = searchTerm.replace(/^(https?:\/\/)?(www\.)?/, '').split('.')[0];
        const searchResults = extensions.map(e => {
          // Semi-randomize availability based on domain name length
          const isAvail = e.available && (cleanName.length % (e.ext.length - 1) !== 0);
          return {
            domain: `${cleanName}${e.ext}`,
            price: e.price,
            available: isAvail,
            extension: e.ext
          };
        });
        setResults(searchResults);
      }, 1000);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSearch(query);
  };

  const handleAddToCart = (domainName: string, price: number) => {
    onAddToCart({
      id: `domain_${domainName}`,
      name: `Domain: ${domainName}`,
      price: price,
      type: 'domain',
      details: '1 Year Domain Registration'
    });
    navigate('/cart');
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferDomain || !authCode) {
      setTransferMsg('Please enter both the domain name and authorization auth code.');
      return;
    }
    
    // Add domain transfer to cart
    onAddToCart({
      id: `transfer_${transferDomain}`,
      name: `Transfer: ${transferDomain}`,
      price: 599, // default transfer price
      type: 'domain_transfer',
      details: `Auth Code: ${authCode}`
    });
    setTransferMsg(`Successfully added transfer request for ${transferDomain} to shopping cart!`);
    setTimeout(() => {
      navigate('/cart');
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 pt-28">
      
      {/* Intro */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Find Your Domain Identity</h1>
        <p className="text-sm text-gray-400">Search from hundreds of top level extensions and secure your name instantly with DNS routing.</p>
      </div>

      {/* Main Search Panel */}
      <div className="max-w-3xl mx-auto rounded-3xl glass-panel p-8 card-shine space-y-8 bg-gradient-to-br from-brand-indigo/5 to-transparent">
        <form onSubmit={handleSearchSubmit} className="flex gap-2 p-2 rounded-2xl bg-black/40 border border-white/5 focus-within:border-brand-blue/30 transition-colors">
          <div className="flex-1 flex items-center gap-2 px-3">
            <Globe className="w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search domain name (e.g. mycompany)..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent border-none text-white focus:outline-none placeholder-gray-500 text-sm"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-brand-blue hover:bg-white text-[#030014] font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Check Availability
          </button>
        </form>

        {/* Search Results Display */}
        {searched && (
          <div className="space-y-4 pt-6 border-t border-white/5">
            <h3 className="text-xs uppercase font-bold tracking-wider text-gray-400">Domain Search Results</h3>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 text-gray-400 space-y-2">
                <Loader2 className="w-6 h-6 animate-spin text-brand-blue" />
                <span className="text-xs">Querying WHMCS WHOIS registers...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2.5">
                {results.map((res) => (
                  <div key={res.domain} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-bold text-white">{res.domain}</span>
                      {res.available ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider">Available</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[9px] font-bold uppercase tracking-wider">Taken</span>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      {res.available && (
                        <span className="text-sm font-extrabold text-brand-blue">₹{res.price}/yr</span>
                      )}
                      {res.available ? (
                        <button
                          onClick={() => handleAddToCart(res.domain, res.price)}
                          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-white hover:text-[#030014] transition-all flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                      ) : (
                        <button
                          disabled
                          className="px-4 py-2 rounded-lg bg-white/5 text-gray-500 font-bold text-xs cursor-not-allowed"
                        >
                          Unavailable
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Domain Transfer Panel */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white">Transfer Your Existing Domain</h2>
          <p className="text-xs text-gray-400 mt-1">Move your domains to WebEcho and get an additional 1-year registration extension for free.</p>
        </div>

        <form onSubmit={handleTransferSubmit} className="rounded-2xl glass-panel p-6 border border-white/5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Domain Name</label>
              <input 
                type="text" 
                placeholder="mybrand.com"
                value={transferDomain}
                onChange={(e) => setTransferDomain(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Authorization Code (EPP Key)</label>
              <input 
                type="text" 
                placeholder="Auth-EPP-12345"
                value={authCode}
                onChange={(e) => setAuthCode(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white"
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full py-2.5 rounded-lg bg-white/5 hover:bg-brand-blue hover:text-[#030014] text-white font-bold text-xs transition-all"
          >
            Initiate Domain Transfer
          </button>
          {transferMsg && (
            <p className="text-xs text-brand-blue font-semibold text-center mt-2">{transferMsg}</p>
          )}
        </form>
      </div>

    </div>
  );
}
