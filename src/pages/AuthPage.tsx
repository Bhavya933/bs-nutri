import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Phone,
  Mail,
  User,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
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

export const AuthPage: React.FC = () => {
  const { user, loginWithPhone, loginWithEmail, signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';

  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [method, setMethod] = useState<'phone' | 'email'>('phone');

  // Phone states
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);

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
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [otpBanner, setOtpBanner] = useState<string | null>(null);
  const [previewResetLink, setPreviewResetLink] = useState<string | null>(null);

  // Signup states
  const [name, setName] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [city, setCity] = useState('Jaipur');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Handle reset link query params if opened from email link
  useEffect(() => {
    const token = searchParams.get('resetToken');
    const target = searchParams.get('target');
    const ch = searchParams.get('channel') === 'sms' ? 'sms' : 'email';
    if (token && target) {
      setMode('login');
      setMethod('email');
      setEmailLoginMode('forgot');
      setResetChannel(ch);
      setResetTarget(target);
      setResetToken(token);
      setResetStep('confirm');
      setOtpBanner(`Reset link verified for ${target}. Choose a new password below.`);
    }
  }, [searchParams]);

  // If already logged in, redirect immediately to redirectUrl or profile
  useEffect(() => {
    if (user) {
      navigate(redirectUrl, { replace: true });
    }
  }, [user, redirectUrl, navigate]);

  if (user) {
    return (
      <div className="bg-transparent min-h-screen pb-24 relative">
        <Breadcrumbs items={[{ label: 'Account' }]} />
        <div className="max-w-md mx-auto px-4 pt-12 text-center">
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-card-lux">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="font-heading font-black text-xl text-brand-darkest">
              You are currently logged in!
            </h2>
            <p className="text-xs text-gray-500 mt-1 mb-6">
              Logged in as <strong>{user.name}</strong> ({user.phone})
            </p>
            <div className="flex flex-col gap-2">
              <Link
                to={redirectUrl}
                className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm transition-all"
              >
                Continue to {redirectUrl === '/checkout' ? 'Checkout' : 'My Account'}
              </Link>
              <Link
                to="/shop"
                className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition-colors"
              >
                Shop Pure Vedic Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
      setOtpBanner(`SMS Gateway Preview — OTP for +91 ${phone}: ${res.previewOtp}`);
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
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
      navigate(redirectUrl, { replace: true });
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
    const res = await api.sendAuthChallenge({
      target: email,
      channel: 'email',
      purpose: 'login'
    });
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
    setErrorMsg(null);
    const valid = await api.verifyAuthChallenge({ target: email, channel: 'email', otp: emailOtp });
    if (!valid) {
      setLoading(false);
      setErrorMsg('Invalid or expired Gmail OTP.');
      return;
    }
    const res = await loginWithEmail(email, 'otp-verified');
    setLoading(false);
    if (res.success) {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
      navigate(redirectUrl, { replace: true });
    }
  };

  const handleSendPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (resetChannel === 'email' && !resetTarget.includes('@')) {
      setErrorMsg('Please enter a valid Gmail / Email address.');
      return;
    }
    if (resetChannel === 'sms' && resetTarget.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    setErrorMsg(null);
    setPreviewResetLink(null);
    setLoading(true);
    const res = await api.sendAuthChallenge({
      target: resetTarget,
      channel: resetChannel,
      purpose: 'reset',
      resetBaseUrl: `${window.location.origin}/login`
    });
    setLoading(false);
    setResetStep('confirm');
    if (res.deliveryMode === 'live') {
      setOtpBanner(res.message);
    } else {
      setOtpBanner(
        `Preview (${resetChannel === 'email' ? 'Gmail' : 'Mobile'}): OTP is ${res.previewOtp}`
      );
      setPreviewResetLink(res.previewResetLink || null);
    }
  };

  const handleConfirmPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 4) {
      setErrorMsg('New password must be at least 4 characters.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const valid = await api.verifyAuthChallenge({
      target: resetTarget,
      channel: resetChannel,
      otp: resetToken ? undefined : resetOtp,
      token: resetToken || undefined
    });
    if (!valid) {
      setLoading(false);
      setErrorMsg('Invalid or expired reset OTP / link.');
      return;
    }
    const res =
      resetChannel === 'email'
        ? await loginWithEmail(resetTarget, newPassword)
        : await loginWithPhone(resetTarget, resetOtp || '1234');
    setLoading(false);
    if (res.success) {
      confetti({ particleCount: 45, spread: 70, origin: { y: 0.8 } });
      navigate(redirectUrl, { replace: true });
    }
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
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
      navigate(redirectUrl, { replace: true });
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
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.8 } });
      navigate(redirectUrl, { replace: true });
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
      navigate(redirectUrl, { replace: true });
    } else {
      setErrorMsg(res.message || 'Google authentication failed');
    }
  };

  return (
    <div className="bg-transparent min-h-screen pb-16 relative">
      {user && <Breadcrumbs items={[{ label: mode === 'login' ? 'Login' : 'Sign Up' }]} />}

      <div className="max-w-md mx-auto px-4 pt-6 sm:pt-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-card-lux">
          {/* Top Brand Logo & Title */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-surface border border-brand/20 text-brand mb-3 shadow-xs">
              <ShieldCheck size={28} />
            </div>
            <h1 className="font-heading font-black text-2xl text-brand-darkest">
              {mode === 'login' ? 'Sign In to BS Nutri' : 'Create Pure Account'}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              {mode === 'login'
                ? 'Track your orders, view saved delivery addresses & reorder pure nutrition.'
                : 'Get 100% certified Vedic Bilona Ghee & Cold-Pressed Lakdi Ghani Oils.'}
            </p>
          </div>

          {/* Protected Store Notice */}
          {redirectUrl === '/checkout' ? (
            <div className="mb-5 p-3.5 bg-amber-50 border border-amber-200/90 rounded-2xl text-xs text-amber-900 font-bold flex items-center gap-3 shadow-2xs">
              <span className="text-xl shrink-0">🛒</span>
              <div>
                <span className="block font-heading font-extrabold text-brand-darkest">Complete Your Order</span>
                <span className="text-[11px] text-gray-600 font-medium">Please login or sign up to confirm your delivery address & dispatch.</span>
              </div>
            </div>
          ) : (
            <div className="mb-5 p-3.5 bg-[#ECF7F2] border border-[#BCE4D0] rounded-2xl text-xs text-[#00483E] font-bold flex items-center gap-3 shadow-2xs">
              <span className="text-xl shrink-0">🔒</span>
              <div>
                <span className="block font-heading font-extrabold">Customer Sign In Required</span>
                <span className="text-[11px] text-gray-600 font-medium">Cart, Buy Now, Orders, Tracking aur Account features use karne ke liye pehle login ya sign up karein.</span>
              </div>
            </div>
          )}

          {/* Mode Switch Tabs */}
          <div className="grid grid-cols-2 p-1 bg-gray-100 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`py-2 text-xs font-bold rounded-lg transition-all text-center ${
                mode === 'login'
                  ? 'bg-white text-brand shadow-xs'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className={`py-2 text-xs font-bold rounded-lg transition-all text-center ${
                mode === 'signup'
                  ? 'bg-white text-brand shadow-xs'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Register New
            </button>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {mode === 'login' ? (
            /* Login Form */
            <div>
              <div className="flex bg-gray-50 p-1 rounded-xl mb-4 border border-gray-100">
                <button
                  type="button"
                  onClick={() => setMethod('phone')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    method === 'phone' ? 'bg-white text-brand shadow-xs' : 'text-gray-500'
                  }`}
                >
                  <Phone size={13} />
                  <span>Mobile OTP</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('email')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    method === 'email' ? 'bg-white text-brand shadow-xs' : 'text-gray-500'
                  }`}
                >
                  <Mail size={13} />
                  <span>Email</span>
                </button>
              </div>

              {method === 'phone' ? (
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
                      <span>{loading ? 'Verifying...' : 'Verify & Sign In'}</span>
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
                        className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
                      >
                        {loading ? 'Signing In...' : 'Sign In'}
                      </button>
                    </form>
                  )}

                  {emailLoginMode === 'otp' &&
                    (!emailOtpSent ? (
                      <form onSubmit={handleSendEmailOtp} className="space-y-3.5">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                            Gmail / Email Address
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
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer"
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
                          className="w-full px-4 py-2.5 text-center text-base tracking-[0.4em] font-black bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                        />
                        <button
                          type="submit"
                          disabled={loading || emailOtp.length < 4}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer"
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
                          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
                        />

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs cursor-pointer"
                        >
                          {loading
                            ? 'Sending...'
                            : resetChannel === 'email'
                            ? 'Send Reset Link & OTP to Gmail'
                            : 'Send Reset OTP to Mobile'}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleConfirmPasswordReset} className="space-y-3 text-xs">
                        {otpBanner && (
                          <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-[11px] text-brand-darkest space-y-1">
                            <div>{otpBanner}</div>
                            {previewResetLink && (
                              <a
                                href={previewResetLink}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setResetToken('preview_link');
                                }}
                                className="inline-block font-bold text-brand underline"
                              >
                                Open Reset Link
                              </a>
                            )}
                          </div>
                        )}
                        {!resetToken && (
                          <input
                            type="text"
                            required
                            maxLength={4}
                            placeholder="Enter 4-Digit Reset OTP"
                            value={resetOtp}
                            onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, ''))}
                            className="w-full px-4 py-2 text-center tracking-widest font-bold bg-gray-50 border border-gray-200 rounded-xl"
                          />
                        )}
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

              {/* Google Sign In Divider & Button */}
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
            </div>
          ) : (
            /* Signup Form */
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
                    placeholder="Enter full name"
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
                    placeholder="Enter 10-digit mobile number"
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
                    placeholder="yourname@gmail.com"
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
                <span>{loading ? 'Creating Account...' : 'Register Account'}</span>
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
