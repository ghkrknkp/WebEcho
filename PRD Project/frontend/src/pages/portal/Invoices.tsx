import React, { useState, useEffect } from 'react';
import { FileText, Download, CheckCircle, AlertCircle, MapPin, Phone, Mail } from 'lucide-react';

export default function Invoices() {
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);
  const [invoices, setInvoices] = useState<any[]>([
    {
      id: 'INV-2026-004',
      date: 'July 28, 2026',
      amount: 1060.82, // including GST (18%)
      status: 'Paid',
      items: [
        { desc: 'VPS 2 (Enhanced) - 1 Month hosting', basePrice: 899 }
      ]
    }
  ]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28 space-y-8">
      
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">Billing & Transactions</span>
          <h1 className="text-3xl font-extrabold text-white">Invoices</h1>
        </div>
      </div>

      {selectedInvoice ? (
        /* ================= DETAILED INVOICE PDF MOCK ================= */
        <div className="max-w-3xl mx-auto space-y-6">
          <button 
            onClick={() => setSelectedInvoice(null)}
            className="text-xs text-brand-blue hover:text-white transition-colors print:hidden"
          >
            ← Back to invoices list
          </button>

          {/* Printable Invoice Page */}
          <div className="rounded-2xl border border-white/10 bg-white text-gray-800 p-8 sm:p-12 space-y-8 shadow-2xl relative overflow-hidden" id="printable-area">
            
            {/* Status watermark */}
            <div className="absolute top-8 right-8 print:top-6 print:right-6">
              <span className={`px-4 py-1.5 rounded-full border text-sm font-extrabold uppercase tracking-widest ${selectedInvoice.status === 'Paid' ? 'bg-emerald-50 border-emerald-300 text-emerald-600' : 'bg-red-50 border-red-300 text-red-600'}`}>
                {selectedInvoice.status}
              </span>
            </div>

            {/* Corporate Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start pb-6 border-b border-gray-100">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <svg className="w-8 h-8 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <span className="font-extrabold text-2xl tracking-tight text-gray-900">
                    Web<span className="text-indigo-600">Echo</span>
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">A Brand of THE CTC AGENCY</p>
                <div className="text-xs text-gray-400 space-y-1">
                  <p className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-500" /> Road No: 10, Banjara Hills, Hyderabad, TS - 500034</p>
                  <p className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-indigo-500" /> +91-7660011013</p>
                  <p className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-indigo-500" /> info@thectcagency.com</p>
                </div>
              </div>

              <div className="md:text-right space-y-1.5 pt-4 md:pt-0">
                <h3 className="text-lg font-bold text-gray-900">INVOICE</h3>
                <p className="text-xs text-gray-500">Invoice ID: <strong className="text-gray-700 font-mono">{selectedInvoice.id}</strong></p>
                <p className="text-xs text-gray-500">Billing Date: {selectedInvoice.date}</p>
              </div>
            </div>

            {/* Bill To details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <span className="text-gray-400 block uppercase font-bold text-[9px] tracking-widest">Customer Details</span>
                <p className="font-bold text-gray-900">John Doe</p>
                <p className="text-gray-500">DevCorp Solutions</p>
                <p className="text-gray-500">Banjara Hills, Hyderabad, India</p>
              </div>
              <div className="md:text-right space-y-1">
                <span className="text-gray-400 block uppercase font-bold text-[9px] tracking-widest">Tax Information</span>
                <p className="text-gray-500">GSTIN: <strong className="text-gray-700 font-mono">36AAAAC1234A1Z1</strong></p>
                <p className="text-gray-500">Company Type: Information Technology</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[9px]">
                    <th className="py-2.5">Item Description</th>
                    <th className="py-2.5 text-right">Base Price (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600">
                  {selectedInvoice.items.map((item: any, i: number) => (
                    <tr key={i}>
                      <td className="py-3 font-semibold text-gray-800">{item.desc}</td>
                      <td className="py-3 text-right font-mono">₹{(item.basePrice).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Math summary with GST */}
            <div className="border-t border-gray-100 pt-6 flex flex-col items-end text-xs text-gray-600 space-y-2">
              {(() => {
                const subTotal = selectedInvoice.items.reduce((acc: number, it: any) => acc + it.basePrice, 0);
                const cgst = subTotal * 0.09;
                const sgst = subTotal * 0.09;
                return (
                  <div className="w-64 space-y-1.5 font-semibold">
                    <div className="flex justify-between">
                      <span>Subtotal (Net):</span>
                      <span className="font-mono">₹{subTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500 text-[11px]">
                      <span>CGST (9.0%):</span>
                      <span className="font-mono">₹{cgst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500 text-[11px]">
                      <span>SGST (9.0%):</span>
                      <span className="font-mono">₹{sgst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2 text-sm font-extrabold text-gray-900">
                      <span>Grand Total (INR):</span>
                      <span className="font-mono">₹{selectedInvoice.amount.toFixed(2)}</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Footer warning */}
            <div className="text-[10px] text-gray-400 text-center border-t border-gray-100 pt-6">
              This is a computer-generated tax invoice issued by THE CTC AGENCY under GST regulations.
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 print:hidden">
            <button 
              onClick={handlePrint}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              Print Receipt
            </button>
          </div>
        </div>
      ) : (
        /* Invoice list view */
        <div className="grid grid-cols-1 gap-2.5">
          {invoices.map(inv => (
            <div key={inv.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <h4 className="text-sm font-bold text-white">{inv.id}</h4>
                  <span className="text-[10px] text-gray-500">{inv.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-sm font-extrabold text-white font-mono">₹{(inv.amount).toFixed(2)}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase tracking-wider">{inv.status}</span>
                <button
                  onClick={() => setSelectedInvoice(inv)}
                  className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue text-xs font-semibold text-white transition-all"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
