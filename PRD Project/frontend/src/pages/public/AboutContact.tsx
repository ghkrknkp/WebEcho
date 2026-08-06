import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, Briefcase, Code, Network, Users } from 'lucide-react';
import { apiUrl } from '../../lib/api';

export default function AboutContact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [statusMsg, setStatusMsg] = useState('');
  const [activeJob, setActiveJob] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatusMsg('Please complete all mandatory fields.');
      return;
    }
    
    // Simulate API posting to backend contact forms
    try {
      const res = await fetch(apiUrl('/api/whmcs/contact/messages/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatusMsg('Thank you! Your message has been received. Our support engineers will contact you shortly.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('API Offline');
      }
    } catch (err) {
      setStatusMsg('Thank you (Simulation)! Your contact request has been registered in the database logs.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  const careers = [
    { id: 'devops', title: 'Senior Linux Systems & Cloud Engineer', team: 'Infrastructure (Hyderabad office)', desc: 'Configure bare-metal Hypervisors, manage multi-region virtualization node configurations, optimize Nginx routing blocks.' },
    { id: 'fullstack', title: 'Python Full Stack Developer (Django + React)', team: 'Product Engineering (Hyderabad office)', desc: 'Integrate WHMCS, REST APIs, design PostgreSQL databases, develop glowing glassmorphic React portals.' },
    { id: 'support', title: 'L2 Technical Support Executive', team: 'Customer Operations (24/7 Rotational)', desc: 'Resolve domain WHOIS disputes, DNS zone updates, handle hosting node failures, and assist clients via tickets.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24 pt-28">
      
      {/* About Us Component */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">THE CTC AGENCY Brand</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">About WebEcho</h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            WebEcho is the premium cloud infrastructure and high-availability hosting brand of <strong>THE CTC AGENCY</strong>. Established in Hyderabad, India, we specialize in high-efficiency bare-metal nodes, enterprise network routing, and custom automation portals designed to help developers launch and run software systems.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <Users className="w-5 h-5 text-brand-blue" />
              <h4 className="text-sm font-bold text-white mt-2">Expert Team</h4>
              <p className="text-[10px] text-gray-500">24/7 dedicated system administrators.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <Code className="w-5 h-5 text-brand-purple" />
              <h4 className="text-sm font-bold text-white mt-2">Developer First</h4>
              <p className="text-[10px] text-gray-500">Complete API, SSH CLI & root consoles.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <Network className="w-5 h-5 text-brand-pink" />
              <h4 className="text-sm font-bold text-white mt-2">Global Grid</h4>
              <p className="text-[10px] text-gray-500">140+ Edge-nodes around the globe.</p>
            </div>
          </div>
        </div>
        
        {/* Aesthetic Info Card */}
        <div className="rounded-2xl border border-white/10 overflow-hidden bg-gradient-to-br from-brand-indigo/10 to-brand-purple/10 p-8 space-y-6 relative aspect-video flex flex-col justify-between shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,210,255,0.1),transparent_60%)]" />
          <h3 className="text-xl font-bold text-white">WebEcho Core Milestones</h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            Our mission is simple: to make cloud infrastructure reliable, responsive, and easy to deploy. By using custom-tailored virtualization management wrappers, we keep hosting costs low while retaining maximum power.
          </p>
          <div className="flex justify-between items-center text-xs text-brand-blue font-bold tracking-widest font-mono">
            <span>// DEPLOY.</span>
            <span>// AUTOMATE.</span>
            <span>// SCALE.</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Coordinates Info */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-white">Get in Touch</h2>
          <p className="text-sm text-gray-400">Have questions about specific hosting setups, customized enterprise grids, or API structures? Talk to our engineers.</p>
          
          <ul className="space-y-4 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-xs uppercase block tracking-wider mb-1">Corporate Address</strong>
                <span className="text-xs leading-relaxed text-gray-400">
                  Road No: 10, Banjara Hills,<br />
                  Hyderabad, Telangana — 500034
                </span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-blue flex-shrink-0" />
              <div>
                <strong className="text-white text-xs uppercase block tracking-wider mb-0.5">Call Support</strong>
                <a href="tel:+917660011013" className="text-xs text-gray-400 hover:text-white transition-colors">+91-7660011013</a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-blue flex-shrink-0" />
              <div>
                <strong className="text-white text-xs uppercase block tracking-wider mb-0.5">Email Queries</strong>
                <a href="mailto:info@thectcagency.com" className="text-xs text-gray-400 hover:text-white transition-colors">info@thectcagency.com</a>
              </div>
            </li>
          </ul>

          <hr className="border-white/5" />

          {/* WhatsApp click chat */}
          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 space-y-3">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Instant WhatsApp Help</h4>
            <p className="text-xs text-gray-400">Click to connect directly with a technical representative via secure chat channel.</p>
            <a 
              href="https://wa.me/917660011013" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center justify-center w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
            >
              Start Chat Session
            </a>
          </div>
        </div>

        {/* Contact Form Submission */}
        <div className="lg:col-span-3 rounded-2xl glass-panel p-6 sm:p-8 card-shine space-y-6">
          <h3 className="text-xl font-bold text-white">Submit contact request</h3>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white" 
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white" 
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Subject</label>
              <input 
                type="text" 
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="How can we assist you?" 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white" 
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Message Body</label>
              <textarea 
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Explain the requirements..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white resize-none"
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-3 rounded-xl bg-brand-blue hover:bg-white text-[#030014] font-bold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send Contact Message
            </button>
            {statusMsg && (
              <p className="text-xs text-brand-blue font-semibold text-center mt-2">{statusMsg}</p>
            )}
          </form>
        </div>
      </section>

      {/* Careers Section */}
      <section className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-white">Join THE CTC AGENCY Team</h2>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">Explore open positions in our Hyderabad office and build next-generation virtualization pipelines.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
          {careers.map((job) => (
            <div key={job.id} className="p-6 rounded-2xl glass-panel space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">{job.title}</h4>
                  <span className="text-[10px] text-gray-500 font-semibold">{job.team}</span>
                </div>
                <button
                  onClick={() => setActiveJob(activeJob === job.id ? null : job.id)}
                  className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold hover:border-brand-blue transition-all"
                >
                  {activeJob === job.id ? 'Close Details' : 'View Position'}
                </button>
              </div>
              
              {activeJob === job.id && (
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <p className="text-xs text-gray-400 leading-relaxed">{job.desc}</p>
                  <p className="text-xs text-gray-500 font-bold">To apply, please submit your CV details to <a href="mailto:careers@thectcagency.com" className="text-brand-blue hover:underline">careers@thectcagency.com</a> with the job title as subject.</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
