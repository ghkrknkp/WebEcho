import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-[#05021a] text-gray-400 py-16">
      {/* Decorative radial lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <svg className="w-8 h-8 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Web<span className="text-brand-blue">Echo</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              WebEcho is the official web hosting and cloud infrastructure brand of THE CTC AGENCY. Providing secure, scalable, and premium web services worldwide.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-300">Subscribe to our newsletter</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center max-w-xs relative">
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-brand-blue/50 text-white placeholder-gray-500 transition-colors"
                />
                <button type="submit" className="absolute right-1 p-1.5 rounded-md bg-brand-blue text-[#030014] hover:bg-white transition-colors">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Hosting Sitemap */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Hosting plans</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/hosting/shared" className="hover:text-white transition-colors">Shared Web Hosting</Link></li>
              <li><Link to="/hosting/wordpress" className="hover:text-white transition-colors">WordPress Hosting</Link></li>
              <li><Link to="/hosting/vps" className="hover:text-white transition-colors">VPS Cloud Servers</Link></li>
              <li><Link to="/hosting/cloud" className="hover:text-white transition-colors">Managed Cloud Hosting</Link></li>
              <li><Link to="/hosting/dedicated" className="hover:text-white transition-colors">Dedicated Servers</Link></li>
              <li><Link to="/hosting/reseller" className="hover:text-white transition-colors">Reseller Solutions</Link></li>
            </ul>
          </div>

          {/* Company Sitemap */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Support & Info</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/why-webecho" className="hover:text-white transition-colors">Why WebEcho</Link></li>
              <li><Link to="/data-centers" className="hover:text-white transition-colors">Data Centers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Official Blog</Link></li>
              <li><Link to="/kb" className="hover:text-white transition-colors">Knowledge Base</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Full Pricing</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Registered Office Contact details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Registered Office</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-gray-300">
                  Road No: 10, Banjara Hills,<br />
                  Hyderabad, Telangana — 500034
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <a href="tel:+917660011013" className="text-xs text-gray-300 hover:text-white transition-colors">+91-7660011013</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <a href="mailto:info@thectcagency.com" className="text-xs text-gray-300 hover:text-white transition-colors">info@thectcagency.com</a>
              </li>
            </ul>

            {/* Social media icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-md bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-md bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-md bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-md bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        <hr className="border-white/5 my-10" />

        {/* Legal documents links and copyright statement */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            <Link to="/legal/terms" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
            <Link to="/legal/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/legal/refund" className="hover:text-gray-300 transition-colors">Refund Policy</Link>
            <Link to="/legal/use" className="hover:text-gray-300 transition-colors">Acceptable Use</Link>
            <Link to="/legal/sla" className="hover:text-gray-300 transition-colors">SLA Policy</Link>
          </div>
          <p>© {currentYear} THE CTC AGENCY. All rights reserved. WebEcho is a registered brand of THE CTC AGENCY.</p>
        </div>

      </div>
    </footer>
  );
}
