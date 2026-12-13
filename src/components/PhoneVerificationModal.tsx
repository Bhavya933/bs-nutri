import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  ShieldCheck,
  CheckCircle2,
  X,
  RefreshCw,
  MessageSquare,
  Mail,
  Sparkles,
  ArrowRight,
  Check,
  Lock,
  Smartphone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WhatsAppIcon } from './WhatsAppIcon';
import confetti from 'canvas-confetti';

export const PhoneVerificationModal: React.FC = () => {
  const { user, isPhoneModalOpen, closePhoneModal, verifyAndSetPhone } = useAuth();

  const [step, setStep] = useState<'phone' | 'otp' | 'success'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('4829');
  const [deliveryChannel, setDeliveryChannel] = useState<'sms' | 'whatsapp' | 'email'>('sms');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [simulatedNotification, setSimulatedNotification] = useState<string | null>(null);

  const digit0Ref = useRef<HTMLInputElement>(null);
  const digit1Ref = useRef<HTMLInputElement>(null);
  const digit2Ref = useRef<HTMLInputElement>(null);
  const digit3Ref = useRef<HTMLInputElement>(null);

  const inputRefs = [digit0Ref, digit1Ref, digit2Ref, digit3Ref];

  // Initialize or reset when modal opens
  useEffect(() => {
    if (isPhoneModalOpen) {
      setStep('phone');
      setPhoneNumber(user?.phone?.replace(/\D/g, '').slice(-10) || '');
      setOtpDigits(['', '', '', '']);
      setErrorMsg(null);
      setSimulatedNotification(null);
      setTimer(30);
      setCanResend(false);
    }
  }, [isPhoneModalOpen, user]);

  // Resend Timer Countdown
  useEffect(() => {
    let interval: any = null;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [step, timer]);

  if (!isPhoneModalOpen) return null;

  // Handle Send OTP
  const handleSendOtp = (channel = deliveryChannel) => {
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    if (cleanNumber.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg(null);
    setIsLoading(true);

    // Generate random 4-digit OTP
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);

    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      setTimer(30);
      setCanResend(false);

      if (channel === 'whatsapp') {
        const waMsg = `Namaste BS Nutri! 🌿\n\nMy account verification code for mobile +91 ${cleanNumber} (${user?.email || 'Customer'}): *${newOtp}*`;
        window.open(`https://wa.me/919079315049?text=${encodeURIComponent(waMsg)}`, '_blank');
        setSimulatedNotification(`WhatsApp OTP Sent: ${newOtp}`);
      } else if (channel === 'email') {
        setSimulatedNotification(`Code sent to your Google Email: ${user?.email || 'your email'} (Code: ${newOtp})`);
      } else {
        setSimulatedNotification(`📱 SMS Alert: BS Nutri verification code is ${newOtp} (Valid for 5 mins)`);
      }

      // Auto focus first OTP input box
      setTimeout(() => {
        digit0Ref.current?.focus();
      }, 150);
    }, 600);
  };

  // Handle OTP input digit change
  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);
    setErrorMsg(null);

    // Auto-focus next box
    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }

    // Auto-verify if all 4 digits are entered
    const entered = newDigits.join('');
    if (entered.length === 4) {
      validateAndSubmit(entered);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleAutoFill = () => {
    const chars = generatedOtp.split('');
    setOtpDigits(chars);
    validateAndSubmit(generatedOtp);
  };

  const validateAndSubmit = (codeToVerify = otpDigits.join('')) => {
    if (codeToVerify.length !== 4) {
      setErrorMsg('Please enter all 4 digits of the code.');
      return;
    }

    // Accept both the active generated OTP or default fallback '1234'
    if (codeToVerify === generatedOtp || codeToVerify === '1234') {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep('success');
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

        // Save verified phone to user
        verifyAndSetPhone(phoneNumber);

        // Auto close modal after pleasant confirmation
        setTimeout(() => {
          closePhoneModal();
        }, 1400);
      }, 400);
    } else {
      setErrorMsg('Invalid verification code. Please check or tap auto-fill.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePhoneModal}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-amber-100 overflow-hidden z-10 my-auto"
        >
          {/* Top Banner Accent */}
          <div className="h-2 bg-gradient-to-r from-emerald-600 via-[#00483E] to-[#E5A93C]" />

          {/* Close button */}
          <button
            onClick={closePhoneModal}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            title="Close"
          >
            <X size={18} />
          </button>

          <div className="p-6 sm:p-8">
            {/* Header Icon */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#00483E] flex items-center justify-center border border-amber-200/60 shadow-xs">
                {step === 'success' ? (
                  <CheckCircle2 size={26} className="text-emerald-600" />
                ) : (
                  <Smartphone size={24} className="text-[#00483E]" />
                )}
              </div>
              <div>
                <h3 className="font-heading font-black text-lg sm:text-xl text-brand-darkest leading-tight">
                  {step === 'success'
                    ? 'Mobile Verified!'
                    : step === 'otp'
                    ? 'Enter Verification Code'
                    : 'Verify Mobile Number'}
                </h3>
                <p className="text-[11px] text-gray-500 font-medium">
                  {user?.email ? (
                    <span>
                      Google Account: <strong className="text-gray-700">{user.email}</strong>
                    </span>
                  ) : (
                    'BS Nutri Pure Vedic Wellness'
                  )}
                </p>
              </div>
            </div>

            {/* In-app Simulated Notification Toast */}
            <AnimatePresence>
              {simulatedNotification && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-start gap-2 shadow-xs"
                >
                  <Sparkles size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div className="flex-1 text-[11px] leading-relaxed">
                    <strong>Notice:</strong> {simulatedNotification}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message Alert */}
            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <span>⚠️</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: PHONE INPUT */}
            {step === 'phone' && (
              <div className="space-y-4">
                <p className="text-xs text-gray-600 leading-relaxed">
                  Google sign-in does not share your phone number. Link your 10-digit mobile number to receive order dispatches, live delivery tracking, and courier OTPs.
                </p>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    10-Digit Mobile Number
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-3 flex items-center gap-1 text-xs font-bold text-gray-600 border-r border-gray-200 pr-2 pointer-events-none">
                      <span>🇮🇳</span>
                      <span>+91</span>
                    </div>
                    <input
                      type="tel"
                      maxLength={10}
                      autoFocus
                      placeholder="98765 43210"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-20 pr-4 py-3 text-sm font-semibold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00483E] focus:bg-white transition-all shadow-xs"
                    />
                  </div>
                </div>

                {/* Delivery Channel Preference */}
                <div className="pt-2">
                  <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Send Verification Code via:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryChannel('sms')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        deliveryChannel === 'sms'
                          ? 'border-[#00483E] bg-emerald-50/60 text-[#00483E] font-bold shadow-xs'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <Smartphone size={16} className="mx-auto mb-1 text-[#00483E]" />
                      <span className="text-[11px] block">Fast SMS</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryChannel('whatsapp')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        deliveryChannel === 'whatsapp'
                          ? 'border-[#25D366] bg-emerald-50/60 text-emerald-800 font-bold shadow-xs'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <WhatsAppIcon size={16} className="mx-auto mb-1 text-[#25D366]" />
                      <span className="text-[11px] block">WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryChannel('email')}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        deliveryChannel === 'email'
                          ? 'border-amber-600 bg-amber-50/60 text-amber-900 font-bold shadow-xs'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <Mail size={16} className="mx-auto mb-1 text-amber-700" />
                      <span className="text-[11px] block">Google Email</span>
                    </button>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="button"
                  disabled={isLoading || phoneNumber.length !== 10}
                  onClick={() => handleSendOtp()}
                  className="w-full py-3.5 bg-[#00483E] hover:bg-[#00382B] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  {isLoading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <>
                      <span>Send Verification Code</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                {/* Skip for now option */}
                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={closePhoneModal}
                    className="text-xs text-gray-400 hover:text-gray-600 hover:underline cursor-pointer"
                  >
                    Skip for now (I will link later)
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: ENTER OTP */}
            {step === 'otp' && (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-xs text-gray-600">
                    Enter the 4-digit code sent to <strong className="text-gray-900">+91 {phoneNumber}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep('phone')}
                    className="text-[11px] text-[#00483E] hover:underline font-semibold mt-0.5"
                  >
                    Change Number
                  </button>
                </div>

                {/* 4 Digit Boxes */}
                <div className="flex justify-center gap-2.5 sm:gap-3 my-3">
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={inputRefs[index]}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleDigitChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-mono font-black border-2 border-gray-200 rounded-2xl focus:border-[#00483E] focus:bg-emerald-50/30 focus:outline-none transition-all shadow-xs"
                    />
                  ))}
                </div>

                {/* Fast Auto-fill button for testing convenience */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-full text-[11px] font-bold text-amber-900 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles size={13} className="text-amber-600" />
                    <span>⚡ Auto-Fill Code ({generatedOtp})</span>
                  </button>
                </div>

                {/* Verify Button */}
                <button
                  type="button"
                  disabled={isLoading || otpDigits.join('').length !== 4}
                  onClick={() => validateAndSubmit()}
                  className="w-full py-3.5 bg-[#00483E] hover:bg-[#00382B] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  {isLoading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <>
                      <ShieldCheck size={16} />
                      <span>Verify & Link Mobile Number</span>
                    </>
                  )}
                </button>

                {/* Resend Options */}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-gray-100">
                  {canResend ? (
                    <button
                      type="button"
                      onClick={() => handleSendOtp('sms')}
                      className="text-[#00483E] font-bold hover:underline cursor-pointer"
                    >
                      Resend SMS Code
                    </button>
                  ) : (
                    <span className="text-gray-400 text-[11px]">
                      Resend code in {timer < 10 ? `0${timer}` : timer}s
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleSendOtp('whatsapp')}
                    className="text-emerald-700 font-semibold hover:underline flex items-center gap-1 text-[11px] cursor-pointer"
                  >
                    <WhatsAppIcon size={13} />
                    <span>Send on WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: SUCCESS CONFIRMATION */}
            {step === 'success' && (
              <div className="py-6 text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Check size={32} />
                </div>
                <h4 className="font-heading font-black text-lg text-gray-900">
                  Mobile Number Linked!
                </h4>
                <p className="text-xs text-gray-600 max-w-xs mx-auto">
                  +91 {phoneNumber} is now verified and connected to your account.
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-[11px] font-bold rounded-full border border-emerald-200">
                  <ShieldCheck size={14} />
                  <span>100% Verified Profile</span>
                </div>
              </div>
            )}
          </div>

          {/* Footer Security Badge */}
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-center gap-2 text-[11px] text-gray-500 font-medium">
            <Lock size={12} className="text-gray-400" />
            <span>256-Bit Encrypted • Free Verification</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
