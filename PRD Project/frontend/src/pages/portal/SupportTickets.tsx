import React, { useState } from 'react';
import { HelpCircle, AlertTriangle, Send, CheckCircle, Plus } from 'lucide-react';

export default function SupportTickets() {
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [message, setMessage] = useState('');
  const [creating, setCreating] = useState(false);
  const [replyText, setReplyText] = useState('');

  const [tickets, setTickets] = useState<any[]>([
    {
      id: 'TCK-4819',
      subject: 'Custom Domain DNS Routing configuration delays',
      priority: 'High',
      status: 'Open',
      messages: [
        { sender: 'user', text: 'My domain DNS hasn\'t resolved yet. Please confirm if Hyderabad clusters are configured.', time: '10:15 AM' },
        { sender: 'support', text: 'Hello, your DNS was registered successfully. Propagation can require up to 24 hours. We are monitoring it.', time: '10:30 AM' }
      ]
    }
  ]);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;
    const newTck = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject,
      priority,
      status: 'Open',
      messages: [
        { sender: 'user', text: message, time: 'Just now' }
      ]
    };
    setTickets([newTck, ...tickets]);
    setSubject('');
    setMessage('');
    setCreating(false);
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        const updatedMsgs = [
          ...t.messages,
          { sender: 'user', text: replyText, time: 'Just now' }
        ];
        
        // Auto mock a quick support team response after 1 second for simulation
        setTimeout(() => {
          setTickets(prev => prev.map(pt => {
            if (pt.id === t.id) {
              return {
                ...pt,
                messages: [
                  ...pt.messages,
                  { sender: 'support', text: 'Our network operations team has logged your update and is reviewing the status.', time: 'Just now' }
                ]
              };
            }
            return pt;
          }));
        }, 1500);

        return { ...t, messages: updatedMsgs };
      }
      return t;
    });

    setTickets(updatedTickets);
    setSelectedTicket(updatedTickets.find(t => t.id === selectedTicket.id));
    setReplyText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-8">
      
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">Support Desk</span>
          <h1 className="text-3xl font-extrabold text-white">Technical Support Tickets</h1>
        </div>
        <button 
          onClick={() => setCreating(!creating)}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Raise Ticket
        </button>
      </div>

      {creating ? (
        /* Create ticket form */
        <div className="max-w-xl mx-auto p-6 rounded-2xl glass-panel card-shine space-y-6">
          <h3 className="text-lg font-bold text-white">Create support ticket</h3>
          <form onSubmit={handleCreateTicket} className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Ticket Subject</label>
              <input 
                type="text" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of issue" 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white" 
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Issue Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-[#141235] border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white"
              >
                <option value="Low">Low - General query</option>
                <option value="Medium">Medium - Standard issue</option>
                <option value="High">High - Server downtime</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Description</label>
              <textarea 
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain the problem in detail..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white resize-none"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 py-2.5 rounded-lg bg-brand-blue text-[#030014] font-bold text-xs hover:bg-white transition-all">Submit Ticket</button>
              <button type="button" onClick={() => setCreating(false)} className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold">Cancel</button>
            </div>
          </form>
        </div>
      ) : selectedTicket ? (
        /* Conversation chat log details view */
        <div className="max-w-2xl mx-auto space-y-6">
          <button 
            onClick={() => setSelectedTicket(null)}
            className="text-xs text-brand-blue hover:text-white transition-colors"
          >
            ← Back to ticket list
          </button>
          
          <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-brand-blue font-bold">ID: {selectedTicket.id}</span>
              <h3 className="text-sm font-bold text-white mt-1">{selectedTicket.subject}</h3>
            </div>
            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${selectedTicket.priority === 'High' ? 'bg-red-500/15 border border-red-500/25 text-red-400' : 'bg-indigo-500/15 border border-indigo-500/25 text-indigo-400'}`}>
              {selectedTicket.priority}
            </span>
          </div>

          {/* Messages list */}
          <div className="space-y-4 max-h-[350px] overflow-y-auto p-4 rounded-xl bg-black/40 border border-white/5">
            {selectedTicket.messages.map((m: any, i: number) => (
              <div 
                key={i} 
                className={`p-3.5 rounded-xl max-w-sm text-xs leading-relaxed ${m.sender === 'user' ? 'bg-indigo-600 text-white ml-auto' : 'bg-white/5 border border-white/5 text-gray-200'}`}
              >
                <span className="text-[8px] text-gray-400 block mb-1 uppercase font-bold tracking-wider">{m.sender === 'user' ? 'Me' : 'Support Desk'}</span>
                <p>{m.text}</p>
                <span className="text-[8px] text-gray-500 block text-right mt-1.5">{m.time}</span>
              </div>
            ))}
          </div>

          {/* Reply Form */}
          <form onSubmit={handleReplySubmit} className="flex gap-2">
            <input 
              type="text" 
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your response update..."
              className="flex-1 bg-white/5 border border-white/10 rounded-lg py-2.5 px-3 text-xs focus:outline-none focus:border-brand-blue text-white" 
            />
            <button 
              type="submit" 
              className="px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-white text-[#030014] font-bold text-xs transition-all flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              Reply
            </button>
          </form>
        </div>
      ) : (
        /* Standard ticket listings list view */
        <div className="grid grid-cols-1 gap-2.5">
          {tickets.map(t => (
            <div key={t.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{t.subject}</h4>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${t.priority === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-white/5 text-gray-400 border border-white/5'}`}>{t.priority}</span>
                  </div>
                  <span className="text-[9px] text-gray-500 font-mono">ID: {t.id}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider">{t.status}</span>
                <button
                  onClick={() => setSelectedTicket(t)}
                  className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue text-xs font-semibold text-white transition-all"
                >
                  Open Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
