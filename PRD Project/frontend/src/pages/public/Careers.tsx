import React, { useState } from 'react';
import { Briefcase, Send, MapPin, Clock, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', resume: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const careers = [
    {
      id: 'devops',
      title: 'Senior Linux Systems & Cloud Engineer',
      team: 'Infrastructure',
      location: 'Hyderabad, India (Hybrid)',
      type: 'Full-Time',
      desc: 'Configure bare-metal Hypervisors, manage multi-region virtualization node configurations, and optimize custom Nginx routing gateways.',
      reqs: [
        '5+ years experience managing Linux systems (RHEL/Ubuntu Server).',
        'Strong virtualization knowledge (KVM, QEMU, Proxmox).',
        'Familiarity with network transit controls, BGP protocols, and DDoS deflection setups.',
        'Knowledge of shell scripting, Python, and WHMCS API systems.'
      ]
    },
    {
      id: 'fullstack',
      title: 'Python Full Stack Developer (Django + React)',
      team: 'Product Engineering',
      location: 'Hyderabad, India (Hybrid)',
      type: 'Full-Time',
      desc: 'Integrate WHMCS backend endpoints, design PostgreSQL tables, develop responsive React components, and maintain secure billing middleware.',
      reqs: [
        '3+ years experience with Django and Django REST Framework.',
        'Proficiency in React.js, TypeScript, and modern CSS modules.',
        'Familiarity with JWT auth mechanisms, state models, and Vite compilation.',
        'Understanding of Docker orchestration and Nginx proxies.'
      ]
    },
    {
      id: 'support',
      title: 'L2 Technical Support Executive',
      team: 'Customer Operations',
      location: 'Hyderabad, India (On-site / Rotational)',
      type: 'Full-Time / Shifts',
      desc: 'Resolve customer domain disputes, manage DNS zone file records, inspect active hosting node failures, and assist clients via tickets.',
      reqs: [
        '2+ years experience in a web hosting customer support environment.',
        'Knowledge of DNS, MX records, zone configurations, and domain registers.',
        'Familiarity with WHMCS ticketing and billing controls.',
        'Excellent written and spoken English communication skills.'
      ]
    }
  ];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.resume) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', resume: '', notes: '' });
    }, 1500);
  };

  const handleClose = () => {
    setSelectedJob(null);
    setSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-12">
      {/* Title */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">Join The CTC AGENCY Team</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-sans">Careers at WebEcho</h1>
        <p className="text-sm text-gray-400">Build the future of high-performance hosting and distributed cloud infrastructure. Check out our open roles below.</p>
      </div>

      {/* Career Listings Grid */}
      <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
        {careers.map((job) => (
          <div key={job.id} className="p-6 rounded-2xl glass-panel card-shine flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border border-white/5 bg-gradient-to-r from-brand-purple/5 to-transparent">
            <div className="space-y-3 max-w-xl">
              <div className="flex flex-wrap gap-2 items-center text-xs">
                <span className="px-2 py-0.5 rounded bg-brand-blue/10 text-brand-blue font-bold tracking-wide uppercase text-[9px]">{job.team}</span>
                <span className="flex items-center gap-1 text-gray-500 font-semibold"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                <span className="flex items-center gap-1 text-gray-500 font-semibold"><Clock className="w-3.5 h-3.5" />{job.type}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{job.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{job.desc}</p>
            </div>
            
            <button
              onClick={() => setSelectedJob(job)}
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors self-start sm:self-center whitespace-nowrap"
            >
              View Details & Apply
            </button>
          </div>
        ))}
      </div>

      {/* Details & Apply Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0c0a21] text-gray-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden my-8">
            
            {/* Modal Header */}
            <div className="bg-[#141235] p-5 flex items-center justify-between border-b border-white/5">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-blue tracking-widest">{selectedJob.team} Role Details</span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedJob.title}</h3>
              </div>
              <button 
                onClick={handleClose} 
                className="text-gray-400 hover:text-white transition-colors text-xl font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              {submitted ? (
                /* Success screen */
                <div className="text-center py-12 space-y-4">
                  <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Application Received!</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto">Thank you for applying. The CTC AGENCY talent team will review your credentials and get back to you shortly.</p>
                  <button 
                    onClick={handleClose} 
                    className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                  >
                    Close Modal
                  </button>
                </div>
              ) : (
                /* Job Details & Form */
                <div className="space-y-6">
                  {/* Job description & requirements */}
                  <div className="space-y-4">
                    <p className="text-xs text-gray-300 leading-relaxed">{selectedJob.desc}</p>
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Required skills & experience:</h4>
                      <ul className="list-disc pl-5 text-xs text-gray-400 space-y-1">
                        {selectedJob.reqs.map((req: string, idx: number) => (
                          <li key={idx} className="leading-relaxed">{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <hr className="border-white/5" />

                  {/* Apply Form */}
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Apply for this position</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">Full Name *</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your name" 
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-brand-blue text-white" 
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">Email Address *</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="email@example.com" 
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-brand-blue text-white" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">Resume Link (PDF / Drive) *</label>
                      <input 
                        type="url" 
                        required
                        value={formData.resume}
                        onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
                        placeholder="https://drive.google.com/..." 
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-brand-blue text-white" 
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">Additional Notes</label>
                      <textarea 
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Tell us about yourself..." 
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-brand-blue text-white" 
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          Submit Application
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
