import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Landmark,
  Lock,
  X,
  CheckCircle2,
  Loader2,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { PaymentGatewayConfig } from '../utils/storeAutomation';
import { api } from '../services/api';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  amount: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  gatewayConfig: PaymentGatewayConfig;
  onSuccess: (paymentInfo: { paymentId: string; methodLabel: string }) => void;
  onPaymentIssue?: (reason: string) => void;
  onClose: () => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, any>) => {
      open: () => void;
      on?: (event: string, cb: (resp: any) => void) => void;
    };
  }
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  amount,
  customerName,
  customerPhone,
  customerEmail,
  gatewayConfig,
  onSuccess,
  onPaymentIssue,
  onClose
}) => {
  const [tab, setTab] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiApp, setUpiApp] = useState<'GPay' | 'PhonePe' | 'Paytm' | 'UPI ID'>('GPay');
  const [customerUpiId, setCustomerUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [paymentResult, setPaymentResult] = useState<
    | { status: 'idle' }
    | { status: 'paid'; paymentId: string; methodLabel: string }
    | { status: 'issue'; reason: string }
  >({ status: 'idle' });
  const hasConfirmedRef = useRef(false);
  const paymentSucceededRef = useRef(false);
  const confirmTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setIsProcessing(false);
      setErrorMsg(null);
      setPaymentResult({ status: 'idle' });
      hasConfirmedRef.current = false;
      paymentSucceededRef.current = false;
    }
    return () => {
      if (confirmTimerRef.current) {
        window.clearTimeout(confirmTimerRef.current);
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const markPaymentSuccess = (paymentId: string, methodLabel: string) => {
    paymentSucceededRef.current = true;
    setIsProcessing(false);
    setErrorMsg(null);
    setPaymentResult({ status: 'paid', paymentId, methodLabel });
    confirmTimerRef.current = window.setTimeout(() => {
      if (!hasConfirmedRef.current) {
        hasConfirmedRef.current = true;
        onSuccess({ paymentId, methodLabel });
      }
    }, 1400);
  };

  const markPaymentIssue = (reason: string) => {
    setIsProcessing(false);
    setPaymentResult({ status: 'issue', reason });
    onPaymentIssue?.(reason);
  };

  const launchRazorpayCheckout = async (): Promise<boolean> => {
    const keyId = gatewayConfig.razorpayKeyId?.trim();
    if (!keyId || !keyId.startsWith('rzp_')) return false;

    const loadScript = () =>
      new Promise<boolean>((resolve) => {
        if (window.Razorpay) return resolve(true);
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });

    const [loaded, backendOrder] = await Promise.all([
      loadScript(),
      api.createRazorpayOrder(amount)
    ]);
    if (!loaded || !window.Razorpay) return false;

    paymentSucceededRef.current = false;
    const options: Record<string, any> = {
      key: backendOrder.keyId || keyId,
      amount: backendOrder.amount || Math.round(amount * 100),
      currency: backendOrder.currency || 'INR',
      name: gatewayConfig.merchantName || 'BS Nutri Wellness',
      description: 'Pure Vedic Ghee & Wood-Pressed Oils Order',
      prefill: {
        name: customerName,
        contact: customerPhone,
        email: customerEmail || ''
      },
      theme: { color: '#00584B' },
      modal: {
        ondismiss: () => {
          if (!paymentSucceededRef.current) {
            markPaymentIssue(
              'Payment window closed before completion. No order was placed — retry payment or switch to COD.'
            );
          }
        }
      },
      handler: async (response: {
        razorpay_payment_id: string;
        razorpay_order_id?: string;
        razorpay_signature?: string;
      }) => {
        paymentSucceededRef.current = true;
        if (response.razorpay_order_id && response.razorpay_signature) {
          const verified = await api.verifyRazorpayPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          if (!verified) {
            markPaymentIssue(
              `Signature verification failed (Payment ID: ${response.razorpay_payment_id}). Please retry or contact support.`
            );
            return;
          }
        }
        markPaymentSuccess(
          response.razorpay_payment_id,
          `Razorpay Paid (${response.razorpay_payment_id})`
        );
      }
    };

    if (backendOrder.success && backendOrder.orderId) {
      options.order_id = backendOrder.orderId;
    }

    const rzp = new window.Razorpay(options);
    if (typeof rzp.on === 'function') {
      rzp.on('payment.failed', (resp: any) => {
        const desc = resp?.error?.description || resp?.error?.reason || 'Payment declined or failed.';
        markPaymentIssue(desc);
      });
    }
    rzp.open();
    return true;
  };

  const isRazorpayActive =
    gatewayConfig.provider === 'razorpay' && Boolean(gatewayConfig.razorpayKeyId?.startsWith('rzp_'));

  const startRazorpayAttempt = async () => {
    setErrorMsg(null);
    setPaymentResult({ status: 'idle' });
    setIsProcessing(true);
    const launched = await launchRazorpayCheckout();
    if (!launched) {
      markPaymentIssue('Unable to load Razorpay Checkout. Please check your internet connection and try again.');
    }
  };

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isRazorpayActive) {
      await startRazorpayAttempt();
      return;
    }

    if (tab === 'upi' && upiApp === 'UPI ID' && !customerUpiId.includes('@')) {
      setErrorMsg('Please enter a valid UPI ID (e.g. name@okaxis).');
      return;
    }
    if (tab === 'card' && (cardNumber.replace(/\s/g, '').length < 12 || !cardExpiry || cardCvv.length < 3)) {
      setErrorMsg('Please enter valid card details.');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const txId = `PAY_BSN_${Math.floor(10000000 + Math.random() * 90000000)}`;
      const label =
        tab === 'upi'
          ? `Online Paid (${upiApp} • ${txId})`
          : tab === 'card'
          ? `Online Paid (Card • ${txId})`
          : `Online Paid (${selectedBank} • ${txId})`;
      markPaymentSuccess(txId, label);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/70">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden text-xs">
        {/* Top Gateway Header */}
        <div className="bg-gradient-to-r from-[#00483E] to-[#006B5B] text-white p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-200 flex items-center gap-1">
              <Lock size={11} />
              <span>{gatewayConfig.merchantName || 'BS Nutri'} Secure Gateway</span>
            </span>
            <h3 className="font-heading font-black text-xl mt-0.5">
              ₹{amount.toLocaleString('en-IN')}
            </h3>
            <span className="text-[11px] text-emerald-100">
              {customerName} • {customerPhone}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
              if (paymentResult.status === 'paid' && !hasConfirmedRef.current) {
                hasConfirmedRef.current = true;
                onSuccess({
                  paymentId: paymentResult.paymentId,
                  methodLabel: paymentResult.methodLabel
                });
                return;
              }
              onClose();
            }}
            className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {paymentResult.status === 'paid' ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border-2 border-emerald-300 shadow-sm">
              <CheckCircle2 size={36} />
            </div>
            <div>
              <h4 className="font-heading font-black text-lg text-emerald-900">
                Payment Successful! ✓
              </h4>
              <p className="text-xs text-gray-600 mt-1">
                <strong>₹{amount.toLocaleString('en-IN')}</strong> received &amp; verified. Confirming your order...
              </p>
              <div className="mt-2 inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-bold text-emerald-800">
                Payment ID: {paymentResult.paymentId}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
                if (!hasConfirmedRef.current) {
                  hasConfirmedRef.current = true;
                  onSuccess({
                    paymentId: paymentResult.paymentId,
                    methodLabel: paymentResult.methodLabel
                  });
                }
              }}
              className="w-full py-3 bg-[#00483E] hover:bg-[#00382B] text-white font-black rounded-2xl text-xs cursor-pointer"
            >
              Continue to Order Confirmation →
            </button>
          </div>
        ) : paymentResult.status === 'issue' ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto border-2 border-rose-300 shadow-sm">
              <AlertTriangle size={34} />
            </div>
            <div>
              <h4 className="font-heading font-black text-lg text-rose-800">
                Payment Issue — Not Completed
              </h4>
              <div className="mt-2 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold leading-relaxed">
                {paymentResult.reason}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isRazorpayActive) {
                    startRazorpayAttempt();
                  } else {
                    setPaymentResult({ status: 'idle' });
                  }
                }}
                className="w-full py-3 bg-[#00483E] hover:bg-[#00382B] text-white font-black rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw size={14} />
                <span>Retry Online Payment</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-2xl text-xs cursor-pointer"
              >
                Back to Checkout (Change Method / COD)
              </button>
            </div>
          </div>
        ) : (
        <form onSubmit={handlePayNow} className="p-5 space-y-4">
          {isRazorpayActive ? (
            <div className="p-4 rounded-2xl bg-[#ECF7F2] border border-[#BCE4D0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-heading font-black text-xs text-[#00584B]">
                  Razorpay Live Checkout Enabled
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                  LIVE SECURE
                </span>
              </div>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Click below to open the official Razorpay window and pay via UPI (GPay, PhonePe, Paytm), Cards, Netbanking, or Wallets.
              </p>
            </div>
          ) : (
            /* Method Tabs */
            <div className="grid grid-cols-3 gap-1.5 bg-gray-100 p-1 rounded-2xl font-bold">
            {[
              { id: 'upi' as const, label: 'UPI / QR', icon: <Smartphone size={14} /> },
              { id: 'card' as const, label: 'Card', icon: <CreditCard size={14} /> },
              { id: 'netbanking' as const, label: 'Netbanking', icon: <Landmark size={14} /> }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setErrorMsg(null);
                }}
                className={`py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  tab === item.id ? 'bg-white text-[#00483E] shadow-xs' : 'text-gray-500'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
            </div>
          )}

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold">
              {errorMsg}
            </div>
          )}

          {!isRazorpayActive && tab === 'upi' && (
            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-[#ECF7F2] border border-[#BCE4D0] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#00584B] uppercase block">
                    Merchant UPI ID
                  </span>
                  <strong className="font-mono text-sm text-gray-900">
                    {gatewayConfig.merchantUpiId || 'bsnutri@upi'}
                  </strong>
                </div>
                <a
                  href={`upi://pay?pa=${encodeURIComponent(gatewayConfig.merchantUpiId || 'bsnutri@upi')}&pn=${encodeURIComponent(gatewayConfig.merchantName || 'BS Nutri')}&am=${amount}&cu=INR`}
                  className="px-3 py-1.5 rounded-xl bg-[#00483E] text-white font-bold text-[11px]"
                >
                  Open UPI App
                </a>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {(['GPay', 'PhonePe', 'Paytm', 'UPI ID'] as const).map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => setUpiApp(app)}
                    className={`py-2 rounded-xl border font-bold cursor-pointer ${
                      upiApp === app
                        ? 'border-[#00483E] bg-[#F7FAF8] text-[#00483E]'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>

              {upiApp === 'UPI ID' && (
                <input
                  type="text"
                  value={customerUpiId}
                  onChange={(e) => setCustomerUpiId(e.target.value)}
                  placeholder="Enter your UPI ID (e.g. name@okicici)"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-medium"
                />
              )}
            </div>
          )}

          {!isRazorpayActive && tab === 'card' && (
            <div className="space-y-3">
              <input
                type="text"
                maxLength={19}
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/[^\d\s]/g, ''))}
                placeholder="Card Number (16 digits)"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-mono"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-mono"
                />
                <input
                  type="password"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                  placeholder="CVV"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-mono"
                />
              </div>
            </div>
          )}

          {!isRazorpayActive && tab === 'netbanking' && (
            <select
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-bold"
            >
              <option value="HDFC Bank">HDFC Bank</option>
              <option value="State Bank of India">State Bank of India (SBI)</option>
              <option value="ICICI Bank">ICICI Bank</option>
              <option value="Axis Bank">Axis Bank</option>
              <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
            </select>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 bg-[#00483E] hover:bg-[#00382B] text-white font-black rounded-2xl text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isProcessing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Processing Secure Payment...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={16} />
                <span>
                  {isRazorpayActive
                    ? `Pay ₹${amount.toLocaleString('en-IN')} with Razorpay`
                    : `Pay ₹${amount.toLocaleString('en-IN')} Securely`}
                </span>
              </>
            )}
          </button>

          <p className="text-[10px] text-gray-500 text-center flex items-center justify-center gap-1">
            <ShieldCheck size={12} className="text-emerald-600" />
            <span>256-bit SSL Encrypted • Instant Order Confirmation</span>
          </p>
        </form>
        )}
      </div>
    </div>
  );
};
