import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Phone,
  Mail,
  User,
  ShieldCheck,
  ArrowRight,
  KeyRound,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import { api } from '../services/api';

const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    authModalMode,
    openAuthModal,
    closeAuthModal,
    loginWithPhone,
    loginWithEmail,
    signup,
    loginWithGoogle
  } = useAuth();

  const [activeMethod, setActiveMethod] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(30);

  // Email & Reset states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailLoginMode, setEmailLoginMode] = useState<'password' | 'otp' | 'forgot'>('password');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');
  const [resetTarget, setResetTarget] = useState('');
  const [resetChannel, setResetChannel] = useState<'email' | 'sms'>('email');
  const [resetStep, setResetStep] = useState<'request' | 'confirm'>('request');
  const [resetOtp, setResetOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [otpBanner, setOtpBanner] = useState<string | null>(null);

  // Signup form states
  const [name, setName] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [city, setCity] = useState('Jaipur');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    setErrorMsg(null);
    setOtpBanner(null);
    setLoading(true);
    const res = await api.sendAuthChallenge({
      target: phone,
      channel: 'sms',
      purpose: 'login'
    });
    setLoading(false);
    setIsOtpSent(true);
    if (res.deliveryMode === 'live') {
      setOtpBanner(res.message);
      setOtp('');
    } else {
      setOtpBanner(`SMS Preview — OTP for +91 ${phone}: ${res.previewOtp}`);
      setOtp(res.previewOtp || '');
    }
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const valid = await api.verifyAuthChallenge({ target: phone, channel: 'sms', otp });
    if (!valid) {
      setLoading(false);
      setErrorMsg('Invalid or expired OTP.');
      return;
    }

    const res = await loginWithPhone(phone, otp);
    setLoading(false);
    if (res.success) {
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
    } else {
      setErrorMsg(res.message || 'Invalid OTP');
    }
  };

  const handleSendEmailOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid Gmail / Email address.');
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    const res = await api.sendAuthChallenge({ target: email, channel: 'email', purpose: 'login' });
    setLoading(false);
    setEmailOtpSent(true);
    if (res.deliveryMode === 'live') {
      setOtpBanner(res.message);
      setEmailOtp('');
    } else {
      setOtpBanner(`Email Preview — OTP for ${email}: ${res.previewOtp}`);
      setEmailOtp(res.previewOtp || '');
    }
  };

  const handleVerifyEmailOtpLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const valid = await api.verifyAuthChallenge({ target: email, channel: 'email', otp: emailOtp });
    if (!valid) {
      setLoading(false);
      setErrorMsg('Invalid or expired Gmail OTP.');
      return;
    }
    const res = await loginWithEmail(email, 'otp-verified');
    setLoading(false);
    if (res.success) confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
  };

  const handleSendPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    const res = await api.sendAuthChallenge({
      target: resetTarget,
      channel: resetChannel,
      purpose: 'reset',
      resetBaseUrl: `${window.location.origin}/login`
    });
    setLoading(false);
    setResetStep('confirm');
    setOtpBanner(
      res.deliveryMode === 'live'
        ? res.message
        : `Preview (${resetChannel === 'email' ? 'Gmail' : 'Mobile'}): OTP is ${res.previewOtp}`
    );
  };

  const handleConfirmPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const valid = await api.verifyAuthChallenge({
      target: resetTarget,
      channel: resetChannel,
      otp: resetOtp
    });
    if (!valid) {
      setLoading(false);
      setErrorMsg('Invalid or expired reset OTP.');
      return;
    }
    const res =
      resetChannel === 'email'
        ? await loginWithEmail(resetTarget, newPassword)
        : await loginWithPhone(resetTarget, resetOtp);
    setLoading(false);
    if (res.success) confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const res = await loginWithEmail(email, password);
    setLoading(false);
    if (res.success) {
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
    } else {
      setErrorMsg(res.message || 'Login failed');
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || signupPhone.length < 10 || !signupEmail.includes('@')) {
      setErrorMsg('Please fill in all details correctly.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);

    const res = await signup({
      name,
      phone: signupPhone,
      email: signupEmail,
      address: { city }
    });
    setLoading(false);
    if (res.success) {
      confetti({ particleCount: 45, spread: 70, origin: { y: 0.8 } });
    } else {
      setErrorMsg(res.message || 'Signup failed');
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    setErrorMsg(null);
    const res = await loginWithGoogle();
    setLoading(false);
    if (res.success) {
      confetti({ particleCount: 45, spread: 70, origin: { y: 0.8 } });
    } else {
      setErrorMsg(res.message || 'Google sign-in failed');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-8 z-10 my-auto"
        >
          {/* Close Button */}
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          {/* Header Branding */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-surface border border-brand/20 text-brand mb-2 shadow-xs">
              <ShieldCheck size={26} />
            </div>
            <h3 className="font-heading font-black text-xl text-brand-darkest">
              {authModalMode === 'login' ? 'Welcome to BS Nutri' : 'Create Your Pure Account'}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {authModalMode === 'login'
                ? 'Login to view orders, track delivery & access saved addresses.'
                : 'Join our family for pure Vedic Bilona Ghee & Cold-Pressed Mustard Oil.'}
            </p>
          </div>

          {/* Error Alert */}
          {errorMsg && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {authModalMode === 'login' ? (
            /* =======================
               LOGIN MODE
               ======================= */
            <div>
              {/* Method Switch Tabs (Phone OTP vs Email) */}
              <div className="flex bg-gray-100 p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveMethod('phone');
                    setErrorMsg(null);
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    activeMethod === 'phone'
                      ? 'bg-white text-brand shadow-xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Phone size={13} />
                  <span>Mobile OTP (Fast)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMethod('email');
                    setErrorMsg(null);
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    activeMethod === 'email'
                      ? 'bg-white text-brand shadow-xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Mail size={13} />
                  <span>Email & Password</span>
                </button>
              </div>

              {activeMethod === 'phone' ? (
                /* Phone OTP Login */
                !isOtpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Mobile Number
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          placeholder="98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          className="w-full pl-12 pr-4 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand font-medium tracking-wider"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || phone.length < 10}
                      className="w-full py-2.5 bg-brand hover:bg-brand-light disabled:bg-gray-300 text-white font-bold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95"
                    >
                      <span>{loading ? 'Sending OTP...' : 'Send Login OTP'}</span>
                      <ArrowRight size={14} />
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handlePhoneLogin} className="space-y-4">
                    <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-[11px] text-brand-darkest">
                      <span>{otpBanner || <>OTP sent to <strong>+91 {phone}</strong></>}</span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Enter 4-Digit OTP
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={4}
                        placeholder="1234"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full px-4 py-2.5 text-center text-base tracking-[0.4em] font-black bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading || otp.length < 4}
                      className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95"
                    >
                      <CheckCircle2 size={14} />
                      <span>{loading ? 'Verifying...' : 'Verify & Log In'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsOtpSent(false)}
                      className="w-full text-center text-[11px] text-gray-500 hover:text-brand font-medium"
                    >
                      Change Mobile Number
                    </button>
                  </form>
                )
              ) : (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-gray-600">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEmailLoginMode('password');
                          setErrorMsg(null);
                          setOtpBanner(null);
                        }}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                          emailLoginMode === 'password' ? 'bg-brand/10 text-brand' : 'text-gray-500'
                        }`}
                      >
                        Password
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEmailLoginMode('otp');
                          setEmailOtpSent(false);
                          setErrorMsg(null);
                          setOtpBanner(null);
                        }}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                          emailLoginMode === 'otp' ? 'bg-brand/10 text-brand' : 'text-gray-500'
                        }`}
                      >
                        Gmail OTP
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEmailLoginMode('forgot');
                        setResetStep('request');
                        setResetTarget(email || '');
                        setErrorMsg(null);
                        setOtpBanner(null);
                      }}
                      className="text-brand hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  {emailLoginMode === 'password' && (
                    <form onSubmit={handleEmailLogin} className="space-y-3.5">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                          Email / Gmail Address
                        </label>
                        <div className="relative">
                          <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            type="email"
                            required
                            placeholder="yourname@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            type="password"
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <KeyRound size={14} />
                        <span>{loading ? 'Logging in...' : 'Sign In'}</span>
                      </button>
                    </form>
                  )}

                  {emailLoginMode === 'otp' &&
                    (!emailOtpSent ? (
                      <form onSubmit={handleSendEmailOtp} className="space-y-3.5">
                        <input
                          type="email"
                          required
                          placeholder="yourname@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                        />
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs cursor-pointer"
                        >
                          {loading ? 'Sending OTP...' : 'Send Login OTP to Gmail'}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleVerifyEmailOtpLogin} className="space-y-3.5">
                        {otpBanner && (
                          <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-[11px] text-brand-darkest">
                            {otpBanner}
                          </div>
                        )}
                        <input
                          type="text"
                          required
                          maxLength={4}
                          placeholder="Enter 4-Digit Gmail OTP"
                          value={emailOtp}
                          onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, ''))}
                          className="w-full px-4 py-2 text-center tracking-widest font-black bg-gray-50 border border-gray-200 rounded-xl"
                        />
                        <button
                          type="submit"
                          disabled={loading || emailOtp.length < 4}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs cursor-pointer"
                        >
                          {loading ? 'Verifying...' : 'Verify Gmail OTP & Sign In'}
                        </button>
                      </form>
                    ))}

                  {emailLoginMode === 'forgot' &&
                    (resetStep === 'request' ? (
                      <form onSubmit={handleSendPasswordReset} className="space-y-3 text-xs">
                        <div className="flex bg-gray-100 p-1 rounded-xl">
                          <button
                            type="button"
                            onClick={() => {
                              setResetChannel('email');
                              setResetTarget('');
                            }}
                            className={`flex-1 py-1 rounded-lg font-bold cursor-pointer ${
                              resetChannel === 'email' ? 'bg-white text-brand shadow-xs' : 'text-gray-500'
                            }`}
                          >
                            Gmail Reset Link
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setResetChannel('sms');
                              setResetTarget('');
                            }}
                            className={`flex-1 py-1 rounded-lg font-bold cursor-pointer ${
                              resetChannel === 'sms' ? 'bg-white text-brand shadow-xs' : 'text-gray-500'
                            }`}
                          >
                            Mobile OTP
                          </button>
                        </div>
                        <input
                          type={resetChannel === 'email' ? 'email' : 'tel'}
                          required
                          maxLength={resetChannel === 'email' ? 80 : 10}
                          placeholder={
                            resetChannel === 'email' ? 'yourname@gmail.com' : '10-digit mobile number'
                          }
                          value={resetTarget}
                          onChange={(e) =>
                            setResetTarget(
                              resetChannel === 'email'
                                ? e.target.value
                                : e.target.value.replace(/\D/g, '')
                            )
                          }
                          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl"
                        />
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs cursor-pointer"
                        >
                          {loading ? 'Sending...' : 'Send Reset OTP / Link'}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleConfirmPasswordReset} className="space-y-3 text-xs">
                        {otpBanner && (
                          <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-[11px] text-brand-darkest">
                            {otpBanner}
                          </div>
                        )}
                        <input
                          type="text"
                          required
                          maxLength={4}
                          placeholder="Enter 4-Digit Reset OTP"
                          value={resetOtp}
                          onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, ''))}
                          className="w-full px-4 py-2 text-center tracking-widest font-bold bg-gray-50 border border-gray-200 rounded-xl"
                        />
                        <input
                          type="password"
                          required
                          placeholder="Enter New Password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl"
                        />
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs cursor-pointer"
                        >
                          {loading ? 'Resetting...' : 'Reset Password & Sign In'}
                        </button>
                      </form>
                    ))}
                </div>
              )}

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase">
                  <span className="bg-white px-2.5 text-gray-400 font-bold tracking-wider">or continue with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full py-2.5 px-4 bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-xl text-xs font-bold text-gray-700 shadow-2xs transition-all flex items-center justify-center gap-2.5 cursor-pointer active:scale-98"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>

              {/* Switch to Signup */}
              <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-500">
                  Don't have an account yet?{' '}
                  <button
                    onClick={() => {
                      openAuthModal('signup');
                      setErrorMsg(null);
                    }}
                    className="text-brand font-bold hover:underline"
                  >
                    Sign Up Now
                  </button>
                </p>
              </div>
            </div>
          ) : (
            /* =======================
               SIGNUP / REGISTER MODE
               ======================= */
            <div>
              <form onSubmit={handleSignupSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Mobile Number (For Delivery Updates)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="98765 43210"
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-11 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="bhavya@example.com"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jaipur, Rajasthan"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                >
                  <ShieldCheck size={14} />
                  <span>{loading ? 'Creating Account...' : 'Create Pure Account'}</span>
                </button>
              </form>

              {/* Google Sign Up Divider & Button */}
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase">
                  <span className="bg-white px-2.5 text-gray-400 font-bold tracking-wider">or sign up with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full py-2.5 px-4 bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-xl text-xs font-bold text-gray-700 shadow-2xs transition-all flex items-center justify-center gap-2.5 cursor-pointer active:scale-98"
              >
                <GoogleIcon />
                <span>Sign Up with Google</span>
              </button>

              {/* Switch to Login */}
              <div className="mt-5 pt-3 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-500">
                  Already have an account?{' '}
                  <button
                    onClick={() => {
                      openAuthModal('login');
                      setErrorMsg(null);
                    }}
                    className="text-brand font-bold hover:underline"
                  >
                    Log In Here
                  </button>
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
