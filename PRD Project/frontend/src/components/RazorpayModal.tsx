import React, { useState } from 'react';
import { CreditCard, Landmark, CheckCircle, AlertCircle, ShieldAlert, Cpu } from 'lucide-react';

interface RazorpayModalProps {
  amount: number;
  orderId: string;
  email: string;
  phone: string;
  onSuccess: (paymentId: string, signature: string) => void;
  onFailure: (reason: string) => void;
  onClose: () => void;
}

export default function RazorpayModal({
  amount,
  orderId,
  email,
  phone,
  onSuccess,
  onFailure,
  onClose
}: RazorpayModalProps) {
  const [activeTab, setActiveTab] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [processing, setProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCvv, setCardCvv] = useState('123');
  const [upiId, setUpiId] = useState('user@paytm');
  const [netbank, setNetbank] = useState('sbi');

  const handleSimulatePayment = (success: boolean) => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      if (success) {
        // Generate random mock payment id and signature
        const mockPayId = 'pay_' + Math.random().toString(36).substring(2, 14).toUpperCase();
        const mockSig = 'sig_' + Math.random().toString(36).substring(2, 20).toUpperCase();
        onSuccess(mockPayId, mockSig);
      } else {
        onFailure('User cancelled payment or insufficient funds.');
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0c0a21] text-gray-200 shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="bg-[#141235] p-5 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded bg-indigo-600/20 text-indigo-400 font-bold text-lg tracking-wider">
              R
            </div>
            <div>
              <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase">Razorpay Checkout</p>
              <p className="text-sm font-bold text-white">THE CTC AGENCY — WebEcho</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white transition-colors text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Amount bar */}
        <div className="bg-indigo-950/40 px-5 py-3 border-b border-white/5 flex justify-between items-center">
          <span className="text-xs text-gray-400">Order Ref: {orderId}</span>
          <span className="text-base font-extrabold text-brand-blue">₹{(amount).toFixed(2)}</span>
        </div>

        {processing ? (
          /* Processing Loader */
          <div className="flex-1 flex flex-col items-center justify-center py-16 px-6 text-center space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-brand-blue rounded-full animate-spin"></div>
              <Cpu className="absolute w-5 h-5 text-brand-blue" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Authorizing Transaction...</p>
              <p className="text-xs text-gray-400 mt-1">Please do not refresh or click back. Communicating with Razorpay servers.</p>
            </div>
          </div>
        ) : (
          /* Payment Forms */
          <div className="p-5 flex-1 space-y-5">
            {/* Tabs */}
            <div className="flex bg-[#141235] p-1 rounded-lg border border-white/5">
              <button
                onClick={() => setActiveTab('card')}
                className={`flex-1 py-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition-colors ${activeTab === 'card' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <CreditCard className="w-3.5 h-3.5" />
                Cards
              </button>
              <button
                onClick={() => setActiveTab('upi')}
                className={`flex-1 py-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition-colors ${activeTab === 'upi' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                ⚡ UPI
              </button>
              <button
                onClick={() => setActiveTab('netbanking')}
                className={`flex-1 py-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition-colors ${activeTab === 'netbanking' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <Landmark className="w-3.5 h-3.5" />
                Net Banking
              </button>
            </div>

            {/* Form Fields based on tab */}
            {activeTab === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Card Number</label>
                  <input 
                    type="text" 
                    value={cardNumber} 
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Expiry Date</label>
                    <input 
                      type="text" 
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">CVV</label>
                    <input 
                      type="password" 
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue" 
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'upi' && (
              <div className="space-y-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Virtual Payment Address (VPA)</label>
                  <input 
                    type="text" 
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@upi" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue" 
                  />
                </div>
                <p className="text-[10px] text-gray-400">A payment request will be sent to this VPA address.</p>
              </div>
            )}

            {activeTab === 'netbanking' && (
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Select Bank</label>
                <select 
                  value={netbank}
                  onChange={(e) => setNetbank(e.target.value)}
                  className="w-full bg-[#141235] border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white"
                >
                  <option value="sbi">State Bank of India (SBI)</option>
                  <option value="hdfc">HDFC Bank</option>
                  <option value="icici">ICICI Bank</option>
                  <option value="axis">Axis Bank</option>
                  <option value="kotak">Kotak Mahindra Bank</option>
                </select>
              </div>
            )}

            <hr className="border-white/5" />

            {/* Simulation controls */}
            <div className="space-y-2">
              <button
                onClick={() => handleSimulatePayment(true)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Simulate Successful Payment
              </button>
              
              <button
                onClick={() => handleSimulatePayment(false)}
                className="w-full py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-bold text-xs hover:bg-red-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                Simulate Payment Failure
              </button>
            </div>

            {/* Secure payment notice */}
            <div className="flex items-center gap-2 justify-center text-[10px] text-gray-500 py-1 bg-white/[0.01] rounded">
              <ShieldAlert className="w-3 h-3 text-indigo-400" />
              <span>Sandbox simulated layer. No real money will be charged.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
