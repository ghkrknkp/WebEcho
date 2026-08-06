import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search, Server, Cpu, ShieldCheck, Zap, ArrowRight, Star,
  CheckCircle, Database, Globe, Cloud, Lock, Headphones,
  ChevronRight, Play, Activity, Wifi, HardDrive, Mail
} from 'lucide-react';

/* ─── Animated counter hook ─── */
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* ─── Intersection observer hook ─── */
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─── Stat Card with animated counter ─── */
function StatCard({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const { ref, inView } = useInView();
  const count = useCounter(value, 2000, inView);
  return (
    <div ref={ref} className="flex flex-col items-center p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand-blue/30 transition-all duration-500 hover:-translate-y-1">
      <span className="text-3xl sm:text-4xl font-black text-white font-mono">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-xs text-gray-400 mt-2 text-center font-semibold uppercase tracking-wider">{label}</span>
    </div>
  );
}

/* ─── Floating animated blob ─── */
function FloatingBlob({ className }: { className: string }) {
  return (
    <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      style={{ animation: 'floatBlob 8s ease-in-out infinite alternate' }} />
  );
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(searchQuery.trim() ? `/domains/register?q=${encodeURIComponent(searchQuery)}` : '/domains/register');
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterMsg('You are now subscribed to WebEcho updates!');
    setNewsletterEmail('');
    setTimeout(() => setNewsletterMsg(''), 4000);
  };

  /* Features tabs */
  const featureTabs = [
    {
      label: 'Speed',
      icon: Zap,
      title: 'Lightning-Fast NVMe Storage',
      desc: 'Every server runs on enterprise-grade NVMe SSD arrays delivering 10x faster read/write speeds compared to standard SSDs. Powered by LiteSpeed web server and HTTP/3 protocol.',
      points: ['NVMe SSD Fabric Storage', 'LiteSpeed + HTTP/3 Protocol', 'Global CDN edge caching', 'Sub-50ms TTFB response times']
    },
    {
      label: 'Security',
      icon: ShieldCheck,
      title: 'Enterprise-Grade Security Stack',
      desc: 'Your infrastructure is protected by multi-layered DDoS mitigation, real-time malware scanning, and automatic SSL renewal across all plans.',
      points: ['DDoS mitigation up to 1Tbps', 'Free auto-renewing SSL certificates', 'Real-time malware firewall', 'Daily encrypted off-site backups']
    },
    {
      label: 'Support',
      icon: Headphones,
      title: '24/7 Expert Support Engineers',
      desc: 'Our certified infrastructure engineers are available around the clock via live chat, WhatsApp, and ticketing to resolve any issue within minutes.',
      points: ['Average 3-minute response time', 'Certified infrastructure experts', 'Live chat + WhatsApp + tickets', 'Proactive monitoring alerts']
    },
    {
      label: 'Uptime',
      icon: Activity,
      title: '99.99% Uptime SLA Guarantee',
      desc: 'We back every plan with a financially binding 99.99% uptime service level agreement. If we miss it, you get credited automatically.',
      points: ['Financially binding 99.99% SLA', 'Redundant multi-node clusters', 'Automatic failover routing', 'Real-time public status page']
    }
  ];

  /* Hosting plans */
  const plans = [
    {
      name: 'Starter',
      price: 79,
      period: '/mo',
      badge: '',
      color: 'from-brand-blue/20 to-transparent',
      borderColor: 'border-brand-blue/20',
      features: ['1 Website', '30 GB SSD Storage', '10,000 Visitors/mo', 'Free SSL', 'Weekly Backups', 'Email Support']
    },
    {
      name: 'Business',
      price: 149,
      period: '/mo',
      badge: 'Most Popular',
      color: 'from-brand-purple/30 to-brand-blue/10',
      borderColor: 'border-brand-purple/50',
      features: ['100 Websites', '100 GB NVMe Storage', '50,000 Visitors/mo', 'Free SSL + CDN', 'Daily Backups', 'Priority Support']
    },
    {
      name: 'Professional',
      price: 279,
      period: '/mo',
      badge: '',
      color: 'from-brand-cyan/10 to-transparent',
      borderColor: 'border-brand-cyan/20',
      features: ['Unlimited Websites', '200 GB NVMe Storage', '100,000 Visitors/mo', 'Premium SSL', 'Realtime Backups', 'VIP Support']
    }
  ];

  /* Reviews */
  const reviews = [
    { name: 'Rohan Sharma', role: 'CEO, TechVibe Hyderabad', text: 'WebEcho migrated our portal with zero downtime. Uptime is outstanding and local latency is excellent.', rating: 5 },
    { name: 'Anjali Reddy', role: 'Founder, ShopEase India', text: 'The VPS performance blew us away. Our Magento store loads in under 1 second now. Highly recommend.', rating: 5 },
    { name: 'Suresh Iyer', role: 'CTO, DevMatrix', text: 'Their support team resolved a critical DNS issue at 3am within minutes. Exceptional service and infrastructure.', rating: 5 }
  ];

  /* Domain extensions */
  const tlds = ['.com', '.in', '.org', '.net', '.io', '.co', '.ai', '.xyz'];

  /* Inject floating blob keyframe */
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes floatBlob { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(30px,40px) scale(1.15); } }
      @keyframes slideInUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
      @keyframes slideInLeft { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
      @keyframes slideInRight { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      @keyframes pulse-ring { 0%,100% { transform:scale(1); opacity:0.5; } 50% { transform:scale(1.2); opacity:0; } }
      @keyframes marquee { 0% { transform:translateX(0); } 100% { transform:translateX(-50%); } }
      @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-12px); } }
      .animate-slide-up { animation: slideInUp 0.7s ease forwards; }
      .animate-slide-left { animation: slideInLeft 0.7s ease forwards; }
      .animate-slide-right { animation: slideInRight 0.7s ease forwards; }
      .animate-fade { animation: fadeIn 0.7s ease forwards; }
      .animate-float { animation: float 4s ease-in-out infinite; }
      .delay-100 { animation-delay: 0.1s; }
      .delay-200 { animation-delay: 0.2s; }
      .delay-300 { animation-delay: 0.3s; }
      .delay-400 { animation-delay: 0.4s; }
      .delay-500 { animation-delay: 0.5s; }
      .marquee-track { display:flex; animation: marquee 20s linear infinite; }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ══════════════════════════════════════ HERO ══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Animated background blobs */}
        <FloatingBlob className="w-[600px] h-[600px] bg-brand-purple/10 -top-40 -left-40" />
        <FloatingBlob className="w-[500px] h-[500px] bg-brand-blue/10 top-20 -right-40" />
        <FloatingBlob className="w-[400px] h-[400px] bg-brand-cyan/5 bottom-0 left-1/3" />

        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 w-full">

          {/* Left content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs font-bold uppercase tracking-widest animate-slide-up">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
              India's #1 Premium Cloud Hosting
            </div>

            {/* Headline */}
            <h1 className="animate-slide-up delay-100 text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              Host Your Business<br />
              <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan bg-clip-text text-transparent">
                On The Cloud
              </span>
              <br />With Confidence
            </h1>

            {/* Subtitle */}
            <p className="animate-slide-up delay-200 text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Enterprise-grade hosting infrastructure with NVMe storage, 99.99% uptime SLA, LiteSpeed servers, and 24/7 expert support — starting at just ₹79/mo.
            </p>

            {/* Domain Search */}
            <form onSubmit={handleDomainSearch}
              className="animate-slide-up delay-300 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto lg:mx-0">
              <div className="flex-1 flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus-within:border-brand-blue/50 transition-colors">
                <Globe className="w-4 h-4 text-gray-500 shrink-0" />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search your domain name..."
                  className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-500"
                />
              </div>
              <button type="submit"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold text-sm hover:shadow-lg hover:shadow-brand-blue/30 transition-all hover:scale-105 whitespace-nowrap">
                Check Availability
              </button>
            </form>

            {/* TLD Badges */}
            <div className="animate-slide-up delay-400 flex flex-wrap gap-2 justify-center lg:justify-start">
              {tlds.map(tld => (
                <span key={tld}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-400 hover:border-brand-blue/30 hover:text-brand-blue transition-colors cursor-default">
                  {tld}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="animate-slide-up delay-500 flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link to="/hosting/shared"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold text-sm hover:shadow-lg hover:shadow-brand-purple/30 transition-all hover:scale-105">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all">
                <Play className="w-4 h-4 text-brand-blue" /> View Pricing
              </Link>
            </div>
          </div>

          {/* Right — animated server illustration */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative w-full max-w-md animate-float">
              {/* Central server card */}
              <div className="glass-panel rounded-3xl p-8 border border-brand-blue/20 shadow-2xl shadow-brand-blue/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/20 flex items-center justify-center">
                    <Server className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">WebEcho VPS Node</p>
                    <p className="text-gray-500 text-xs">HYD-1 • Active</p>
                  </div>
                  <span className="ml-auto w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* Resource bars */}
                {[
                  { label: 'CPU Usage', value: 28, color: 'bg-brand-blue' },
                  { label: 'RAM Usage', value: 45, color: 'bg-brand-purple' },
                  { label: 'Disk I/O', value: 62, color: 'bg-brand-cyan' },
                  { label: 'Bandwidth', value: 33, color: 'bg-emerald-500' }
                ].map(r => (
                  <div key={r.label} className="mb-4">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-400">{r.label}</span>
                      <span className="text-white font-bold">{r.value}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${r.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${r.value}%`, boxShadow: `0 0 8px var(--color-primary)` }} />
                    </div>
                  </div>
                ))}

                {/* Network stats */}
                <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-white/5">
                  {[
                    { label: 'Uptime', value: '99.99%' },
                    { label: 'Latency', value: '8ms' },
                    { label: 'Requests', value: '4.2k/s' }
                  ].map(s => (
                    <div key={s.label} className="text-center p-2 rounded-lg bg-white/5">
                      <p className="text-white font-black text-sm">{s.value}</p>
                      <p className="text-gray-500 text-[10px] mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge cards */}
              <div className="absolute -top-4 -right-6 glass-panel px-4 py-2.5 rounded-xl border border-emerald-500/20 text-xs font-bold text-emerald-400 flex items-center gap-2 animate-float" style={{ animationDelay: '1s' }}>
                <CheckCircle className="w-3.5 h-3.5" /> 99.99% Uptime
              </div>
              <div className="absolute -bottom-4 -left-6 glass-panel px-4 py-2.5 rounded-xl border border-brand-purple/20 text-xs font-bold text-brand-purple flex items-center gap-2 animate-float" style={{ animationDelay: '2s' }}>
                <Wifi className="w-3.5 h-3.5" /> 10 Gbps Network
              </div>
              <div className="absolute top-1/2 -right-10 glass-panel px-3 py-2 rounded-xl border border-brand-blue/20 text-xs font-bold text-brand-blue flex items-center gap-1.5 animate-float" style={{ animationDelay: '0.5s' }}>
                <ShieldCheck className="w-3.5 h-3.5" /> SSL Secured
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════ PARTNER MARQUEE ══════════════════════════════════════ */}
      <section className="py-10 border-y border-white/5 bg-white/[0.01] overflow-hidden">
        <div className="marquee-track">
          {['Intel', 'AMD', 'Nvidia', 'Dell', 'HP', 'Supermicro', 'Cloudflare', 'AWS Partner', 'Cisco', 'Juniper',
            'Intel', 'AMD', 'Nvidia', 'Dell', 'HP', 'Supermicro', 'Cloudflare', 'AWS Partner', 'Cisco', 'Juniper'].map((p, i) => (
            <div key={i} className="flex items-center gap-2 mx-10 shrink-0">
              <div className="w-2 h-2 rounded-full bg-brand-blue/40" />
              <span className="text-gray-500 font-bold text-sm tracking-widest uppercase">{p}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════ STATS ══════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard value={99} suffix=".99%" label="Uptime SLA Guarantee" />
            <StatCard value={250000} suffix="+" label="Websites Hosted" />
            <StatCard value={140} suffix="+" label="Global Data Centers" />
            <StatCard value={15000} suffix="+" label="Happy Clients" />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════ HOSTING PLANS ══════════════════════════════════════ */}
      <section className="py-20 relative">
        <FloatingBlob className="w-96 h-96 bg-brand-purple/5 right-0 top-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center space-y-4 mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs font-bold uppercase tracking-widest">
              Hosting Plans
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Affordable Plans for Every Scale</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              All plans include free SSL, daily backups, DDoS protection, and 24/7 expert support.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
            {plans.map((plan, idx) => {
              const isPopular = plan.badge === 'Most Popular';
              return (
                <div key={plan.name}
                  className={`flex-1 relative p-8 rounded-3xl border glass-panel flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${plan.borderColor} bg-gradient-to-br ${plan.color}`}
                  style={{ animationDelay: `${idx * 0.15}s` }}>
                  {isPopular && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-purple/30">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="text-lg font-black text-white">{plan.name}</h3>
                  <div className="flex items-end gap-1 mt-4 mb-6">
                    <span className="text-4xl font-black text-white">₹{plan.price}</span>
                    <span className="text-gray-400 text-sm mb-1.5">{plan.period}</span>
                  </div>
                  <hr className="border-white/5 mb-6" />
                  <ul className="space-y-3 flex-1">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/hosting/shared"
                    className={`mt-8 w-full py-3 rounded-xl font-bold text-sm text-center transition-all hover:scale-105 ${isPopular ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-lg shadow-brand-purple/20' : 'bg-white/5 border border-white/10 text-white hover:bg-brand-blue hover:text-white'}`}>
                    Get Started
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="text-center mt-8 text-sm text-gray-500">
            Need a custom plan?{' '}
            <Link to="/contact" className="text-brand-blue hover:underline font-semibold">Contact our sales team →</Link>
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════ FEATURES TABS ══════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <FloatingBlob className="w-96 h-96 bg-brand-blue/5 -left-20 bottom-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-widest">
              Why WebEcho
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Built For Performance & Reliability</h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Tab buttons */}
            <div className="flex lg:flex-col gap-3 lg:w-64 w-full overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {featureTabs.map((tab, i) => {
                const Icon = tab.icon;
                return (
                  <button key={tab.label} onClick={() => setActiveTab(i)}
                    className={`flex items-center gap-3 px-5 py-3.5 rounded-xl text-left transition-all duration-300 whitespace-nowrap shrink-0 ${activeTab === i
                        ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-lg shadow-brand-blue/20'
                        : 'glass-panel border border-white/5 text-gray-400 hover:text-white'}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="font-bold text-sm">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab content */}
            <div className="flex-1 glass-panel rounded-3xl border border-white/5 p-8 space-y-6 transition-all duration-500">
              {(() => {
                const tab = featureTabs[activeTab];
                const Icon = tab.icon;
                return (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center shadow-lg shadow-brand-blue/20">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-black text-white">{tab.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{tab.desc}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tab.points.map(pt => (
                        <li key={pt} className="flex items-center gap-2.5 text-sm text-gray-300">
                          <div className="w-5 h-5 rounded-full bg-brand-blue/20 flex items-center justify-center shrink-0">
                            <CheckCircle className="w-3 h-3 text-brand-blue" />
                          </div>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <Link to="/why-webecho"
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:gap-3 transition-all">
                      Learn more <ChevronRight className="w-4 h-4" />
                    </Link>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════ SERVICE CARDS ROW ══════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-bold uppercase tracking-widest">
              All Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Complete Hosting Ecosystem</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { title: 'Shared Hosting', icon: Server, price: '₹79/mo', desc: 'Fast, reliable hosting for websites & blogs', path: '/hosting/shared', grad: 'from-brand-blue to-cyan-500' },
              { title: 'WordPress Hosting', icon: Zap, price: '₹149/mo', desc: 'LiteSpeed + Redis object cache for WP', path: '/hosting/wordpress', grad: 'from-brand-purple to-brand-blue' },
              { title: 'VPS Servers', icon: Cpu, price: '₹499/mo', desc: 'Dedicated vCPUs with full root access', path: '/hosting/vps', grad: 'from-brand-cyan to-brand-purple' },
              { title: 'Cloud Hosting', icon: Cloud, price: '₹799/mo', desc: 'Clustered cloud with auto-scaling', path: '/hosting/cloud', grad: 'from-brand-purple to-brand-cyan' },
              { title: 'Dedicated Servers', icon: HardDrive, price: '₹9999/mo', desc: '100% bare-metal dedicated hardware', path: '/hosting/dedicated', grad: 'from-brand-blue to-brand-purple' },
              { title: 'SSL Certificates', icon: Lock, price: '₹299/yr', desc: 'SHA-256 encrypted browser certificates', path: '/services/ssl', grad: 'from-emerald-500 to-brand-blue' },
              { title: 'Business Email', icon: Mail, price: '₹50/mo', desc: 'Custom @yourdomain corporate mail', path: '/services/email', grad: 'from-brand-purple to-emerald-500' },
              { title: 'Domain Registration', icon: Globe, price: '₹99/yr', desc: 'Register .com, .in, .org instantly', path: '/domains/register', grad: 'from-brand-cyan to-brand-blue' }
            ].map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <Link key={svc.title} to={svc.path}
                  className="flex-1 min-w-[200px] max-w-[260px] group p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand-blue/30 transition-all duration-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-blue/10 flex flex-col gap-4"
                  style={{ animationDelay: `${idx * 0.07}s` }}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.grad} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm">{svc.title}</h3>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">{svc.desc}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-brand-blue font-black text-sm">{svc.price}</span>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════ TESTIMONIALS ══════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <FloatingBlob className="w-96 h-96 bg-brand-purple/5 right-0 top-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs font-bold uppercase tracking-widest">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">What Our Clients Say</h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {reviews.map((r, i) => (
              <div key={r.name}
                className="flex-1 p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand-blue/20 transition-all duration-400 hover:-translate-y-1 space-y-4"
                style={{ animationDelay: `${i * 0.15}s` }}>
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white font-black text-sm">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{r.name}</p>
                    <p className="text-gray-500 text-xs">{r.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════ NEWSLETTER / CTA ══════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative p-10 sm:p-16 rounded-3xl overflow-hidden bg-gradient-to-br from-brand-blue/20 via-brand-purple/10 to-brand-cyan/5 border border-brand-blue/20">
            <FloatingBlob className="w-64 h-64 bg-brand-purple/20 -top-10 -right-10" />
            <FloatingBlob className="w-48 h-48 bg-brand-blue/20 -bottom-10 -left-10" />
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Start Your Hosting Journey Today
              </h2>
              <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
                Get started in minutes. Subscribe for exclusive deals, product updates, and the latest infrastructure insights from WebEcho.
              </p>
              <form onSubmit={handleNewsletter}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand-blue/50 placeholder-gray-500"
                />
                <button type="submit"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold text-sm hover:shadow-lg hover:shadow-brand-blue/30 transition-all hover:scale-105 whitespace-nowrap">
                  Subscribe Now
                </button>
              </form>
              {newsletterMsg && (
                <p className="text-emerald-400 text-sm font-semibold">{newsletterMsg}</p>
              )}
              <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500 mt-4">
                <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> No spam, ever</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Unsubscribe anytime</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Exclusive deals first</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
