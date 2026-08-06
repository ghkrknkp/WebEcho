import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, ChevronDown, Globe, Server, Cpu, ShieldCheck, Mail, Database, HelpCircle, Palette } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  user: any;
  onLogout: () => void;
}

export default function Navbar({ cartCount, user, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const themes = [
    { id: 'theme-axion', name: 'Axion Theme', color: 'bg-[#2563eb]' },
    { id: 'theme-webecho', name: 'WebEcho Theme', color: 'bg-[#00d2ff]' },
    { id: 'theme-cyberpunk', name: 'Cyberpunk Theme', color: 'bg-[#39ff14]' }
  ];

  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('webecho_theme') || 'theme-axion';
  });

  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    document.body.classList.remove('theme-axion', 'theme-webecho', 'theme-cyberpunk');
    document.body.classList.add(currentTheme);
    localStorage.setItem('webecho_theme', currentTheme);
  }, [currentTheme]);

  const closeMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const hostingServices = [
    { name: 'Shared Hosting', path: '/hosting/shared', icon: Server, desc: 'Reliable & fast hosting for starters' },
    { name: 'WordPress Hosting', path: '/hosting/wordpress', icon: Globe, desc: 'Optimized performance for WP' },
    { name: 'VPS Hosting', path: '/hosting/vps', icon: Cpu, desc: 'Virtual private servers with root access' },
    { name: 'Cloud Hosting', path: '/hosting/cloud', icon: Database, desc: 'Scalable cloud infrastructure' },
    { name: 'Dedicated Servers', path: '/hosting/dedicated', icon: Server, desc: 'High power bare-metal machines' },
    { name: 'Reseller Hosting', path: '/hosting/reseller', icon: Cpu, desc: 'Start your own hosting business' },
    { name: 'Business Email', path: '/services/email', icon: Mail, desc: 'Professional emails for business' },
    { name: 'SSL Certificates', path: '/services/ssl', icon: ShieldCheck, desc: 'Secure your website data' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
              <svg className="w-8 h-8 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="font-extrabold text-xl tracking-tight text-white font-sans">
                Web<span className="text-brand-blue">Echo</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="relative group">
              <button 
                onClick={() => setActiveDropdown(activeDropdown === 'hosting' ? null : 'hosting')}
                onMouseEnter={() => setActiveDropdown('hosting')}
                className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
              >
                Hosting & Services <ChevronDown className="w-4 h-4" />
              </button>

              {activeDropdown === 'hosting' && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-80 rounded-xl glass-panel border border-white/10 p-2 shadow-2xl backdrop-blur-2xl"
                >
                  <div className="grid grid-cols-1 gap-1">
                    {hostingServices.map((srv) => {
                      const Icon = srv.icon;
                      return (
                        <Link
                          key={srv.name}
                          to={srv.path}
                          onClick={closeMenu}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                        >
                          <div className="p-2 rounded-md bg-white/5 text-brand-blue group-hover:bg-brand-blue/20 transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{srv.name}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{srv.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link to="/why-webecho" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Why WebEcho</Link>
            <Link to="/data-centers" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Data Centers</Link>
            <Link to="/domains/register" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Domains</Link>
            <Link to="/pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Pricing</Link>
            <Link to="/about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">About Us</Link>
            <Link to="/careers" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Careers</Link>
            <Link to="/contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Contact</Link>
            <Link to="/blog" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Blog</Link>
            <Link to="/kb" className="text-sm font-medium text-gray-300 hover:text-white transition-colors font-sans">Knowledge Base</Link>
          </div>

          {/* User Controls & Cart */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Selector */}
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2 rounded-lg text-gray-300 hover:text-brand-blue hover:bg-white/5 transition-colors"
                title="Choose Design Theme"
              >
                <Palette className="w-5 h-5" />
              </button>
              {showThemeMenu && (
                <div 
                  onMouseLeave={() => setShowThemeMenu(false)}
                  className="absolute right-0 mt-2 w-48 rounded-xl glass-panel border border-white/10 p-2 shadow-2xl backdrop-blur-2xl z-50 bg-[#111827]/95"
                >
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase font-extrabold text-gray-500 px-2.5 py-1 tracking-widest border-b border-white/5">Select Theme</p>
                    {themes.map(t => (
                      <button
                        key={t.id}
                        onClick={() => { setCurrentTheme(t.id); setShowThemeMenu(false); }}
                        className={`flex items-center gap-2.5 w-full text-left px-2.5 py-2 text-xs font-semibold rounded-lg hover:bg-white/5 transition-colors ${currentTheme === t.id ? 'text-brand-blue' : 'text-gray-300'}`}
                      >
                        <span className={`w-2 h-2 rounded-full ${t.color}`} />
                        <span>{t.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/cart" className="relative p-2 text-gray-300 hover:text-brand-blue transition-colors group">
              <ShoppingCart className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-brand-pink text-[9px] font-bold text-white ring-2 ring-[#030014]">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <Link 
                  to={user.is_staff ? "/admin" : "/portal/dashboard"} 
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue/30 text-sm font-semibold transition-all hover:bg-white/10"
                >
                  <User className="w-4 h-4 text-brand-blue" />
                  <span>{user.is_staff ? "Admin Console" : "My Dashboard"}</span>
                </Link>
                <button 
                  onClick={() => { onLogout(); navigate('/'); }}
                  className="text-sm text-gray-400 hover:text-white transition-colors font-medium"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <Link 
                to="/portal/login" 
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-brand-indigo to-brand-purple text-sm font-semibold hover:shadow-lg hover:shadow-brand-purple/20 transition-all btn-premium text-white"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-3">
            {/* Mobile Theme Selector */}
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2 rounded-lg text-gray-300 hover:text-brand-blue hover:bg-white/5 transition-colors"
                title="Choose Design Theme"
              >
                <Palette className="w-5 h-5" />
              </button>
              {showThemeMenu && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl glass-panel border border-white/10 p-2 shadow-2xl backdrop-blur-2xl z-50 bg-[#111827]">
                  {themes.map(t => (
                    <button
                      key={t.id}
                      onClick={() => { setCurrentTheme(t.id); setShowThemeMenu(false); }}
                      className={`flex items-center gap-2.5 w-full text-left p-2 text-xs font-semibold rounded-lg ${currentTheme === t.id ? 'text-brand-blue' : 'text-gray-300'}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${t.color}`} />
                      <span>{t.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/cart" className="relative p-2 text-gray-300 hover:text-brand-blue transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-brand-pink text-[9px] font-bold text-white ring-2 ring-[#030014]">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden glass-panel border-b border-white/10 mt-2 px-4 pt-2 pb-6 space-y-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 px-3">Hosting & Services</p>
            {hostingServices.map((srv) => (
              <Link
                key={srv.name}
                to={srv.path}
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
              >
                {srv.name}
              </Link>
            ))}
          </div>

          <hr className="border-white/5" />

          <div className="space-y-1">
            <Link to="/why-webecho" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Why WebEcho</Link>
            <Link to="/data-centers" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Data Centers</Link>
            <Link to="/domains/register" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Domains</Link>
            <Link to="/pricing" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Pricing</Link>
            <Link to="/about" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">About Us</Link>
            <Link to="/careers" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Careers</Link>
            <Link to="/contact" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Contact</Link>
            <Link to="/blog" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Blog</Link>
            <Link to="/kb" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white font-sans">Knowledge Base</Link>
          </div>

          <hr className="border-white/5" />

          <div className="pt-2">
            {user ? (
              <div className="space-y-2">
                <Link
                  to={user.is_staff ? "/admin" : "/portal/dashboard"}
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-center text-sm font-semibold"
                >
                  <User className="w-4 h-4 text-brand-blue" />
                  {user.is_staff ? "Admin Console" : "My Dashboard"}
                </Link>
                <button
                  onClick={() => { onLogout(); closeMenu(); navigate('/'); }}
                  className="block w-full text-center px-4 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold hover:bg-red-500/20 transition-all"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <Link
                to="/portal/login"
                onClick={closeMenu}
                className="block text-center w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-brand-indigo to-brand-purple text-sm font-semibold text-white btn-premium"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
