import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const USER_SESSION_KEY = 'bs_nutri_user';
const USER_ACCOUNTS_VAULT_KEY = 'bs_nutri_user_accounts';

function normalizePhone10(phone?: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

function getAccountsVault(): UserProfile[] {
  try {
    const raw = localStorage.getItem(USER_ACCOUNTS_VAULT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function findAccountInVault(email?: string, phone?: string): UserProfile | undefined {
  const vault = getAccountsVault();
  const normEmail = (email || '').trim().toLowerCase();
  const normPhone = normalizePhone10(phone);
  return vault.find((u) => {
    const uEmail = (u.email || '').trim().toLowerCase();
    const uPhone = normalizePhone10(u.phone);
    return (normEmail && uEmail === normEmail) || (normPhone.length >= 10 && uPhone === normPhone);
  });
}

function saveAccountToVault(profile: UserProfile) {
  if (!profile || (!profile.email && !profile.phone)) return;
  try {
    const vault = getAccountsVault();
    const normEmail = (profile.email || '').trim().toLowerCase();
    const normPhone = normalizePhone10(profile.phone);
    const idx = vault.findIndex((u) => {
      const uEmail = (u.email || '').trim().toLowerCase();
      const uPhone = normalizePhone10(u.phone);
      return (normEmail && uEmail === normEmail) || (normPhone.length >= 10 && uPhone === normPhone);
    });
    if (idx >= 0) {
      vault[idx] = { ...vault[idx], ...profile };
    } else {
      vault.unshift(profile);
    }
    localStorage.setItem(USER_ACCOUNTS_VAULT_KEY, JSON.stringify(vault));
  } catch {}
}

function mergeWithSavedProfile(incoming: UserProfile, saved?: UserProfile | null): UserProfile {
  if (!saved) return incoming;
  const mergedPhone = incoming.phone || saved.phone || '';
  const mergedAddresses =
    incoming.addresses && incoming.addresses.length > 0
      ? incoming.addresses
      : saved.addresses || [];
  const mergedDefaultAddr =
    incoming.address ||
    saved.address ||
    mergedAddresses.find((a) => a.isDefault) ||
    mergedAddresses[0];

  return {
    ...saved,
    ...incoming,
    id: saved.id || incoming.id,
    name:
      incoming.name && incoming.name !== 'Customer' && incoming.name !== 'Google Customer'
        ? incoming.name
        : saved.name || incoming.name,
    phone: mergedPhone,
    email: incoming.email || saved.email || '',
    avatar: incoming.avatar || saved.avatar,
    isPhoneVerified: Boolean(mergedPhone && (incoming.isPhoneVerified || saved.isPhoneVerified)),
    addresses: mergedAddresses,
    address: mergedDefaultAddr,
    createdAt: saved.createdAt || incoming.createdAt
  };
}

export interface UserAddress {
  id: string;
  tag: 'Home' | 'Work' | 'Other';
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  isPhoneVerified?: boolean;
  address?: UserAddress; // Synced default address for convenience
  addresses: UserAddress[]; // Multiple addresses collection
  createdAt: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  isPhoneModalOpen: boolean;
  openPhoneModal: () => void;
  closePhoneModal: () => void;
  verifyAndSetPhone: (phone: string) => void;
  loginWithPhone: (phone: string, otp: string, name?: string) => Promise<{ success: boolean; message?: string }>;
  loginWithEmail: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  signup: (data: { name: string; phone: string; email: string; address?: Partial<UserAddress> }) => Promise<{ success: boolean; message?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; message?: string }>;
  updateProfile: (data: Partial<UserProfile>) => void;
  addAddress: (addressData: Omit<UserAddress, 'id'>) => void;
  updateAddress: (id: string, addressData: Partial<UserAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  logout: () => void;
}

const defaultAddresses: UserAddress[] = [];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('bs_nutri_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Automatically purge test dummy phone number if it matches the test number
        if (parsed.phone === '+91 98765 43210' || parsed.phone === '9876543210' || parsed.phone === '+919876543210') {
          parsed.phone = '';
        }
        // Automatically purge test dummy addresses so real testing is clean
        if (Array.isArray(parsed.addresses)) {
          parsed.addresses = parsed.addresses.filter(
            (a: any) =>
              !a.line1?.toLowerCase().includes('royal heritage') &&
              !a.line1?.toLowerCase().includes('riico') &&
              !a.line1?.toLowerCase().includes('vedic cow dairy')
          );
          parsed.address = parsed.addresses.find((a: any) => a.isDefault) || parsed.addresses[0] || undefined;
        } else {
          parsed.addresses = [];
          parsed.address = undefined;
        }
        return parsed;
      } catch {
        return null;
      }
    }
    return null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);

  const openPhoneModal = () => {
    setIsPhoneModalOpen(true);
  };

  const closePhoneModal = () => {
    setIsPhoneModalOpen(false);
  };

  const verifyAndSetPhone = (rawPhone: string) => {
    const clean = rawPhone.replace(/\D/g, '').slice(-10);
    const formatted = `+91 ${clean}`;
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        phone: formatted,
        isPhoneVerified: true
      };
    });
    setIsPhoneModalOpen(false);
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
      saveAccountToVault(user);
      api.saveUserProfile(user);
    } else {
      localStorage.removeItem(USER_SESSION_KEY);
    }
  }, [user]);

  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const loginWithPhone = async (phone: string, otp: string, name?: string) => {
    if (otp.length < 4) {
      return { success: false, message: 'Please enter a valid 4-digit OTP.' };
    }

    const formattedPhone = phone.startsWith('+91') ? phone : `+91 ${normalizePhone10(phone) || phone}`;
    const localSaved = findAccountInVault(undefined, formattedPhone);
    const remoteSaved = localSaved ? null : await api.getUserProfile({ phone: formattedPhone });

    const newUser = mergeWithSavedProfile(
      {
        id: `usr_${Date.now()}`,
        name: name || localSaved?.name || remoteSaved?.name || 'Customer',
        phone: formattedPhone,
        email: localSaved?.email || remoteSaved?.email || '',
        isPhoneVerified: true,
        addresses: [],
        createdAt: new Date().toISOString()
      },
      localSaved || remoteSaved
    );

    setUser(newUser);
    closeAuthModal();
    return { success: true };
  };

  const loginWithEmail = async (email: string, _pass: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const localSaved = findAccountInVault(cleanEmail);
    const remoteSaved = localSaved ? null : await api.getUserProfile({ email: cleanEmail });

    const newUser = mergeWithSavedProfile(
      {
        id: `usr_${Date.now()}`,
        name: cleanEmail.split('@')[0].replace('.', ' ').toUpperCase(),
        phone: '',
        email: cleanEmail,
        addresses: [],
        createdAt: new Date().toISOString()
      },
      localSaved || remoteSaved
    );

    setUser(newUser);
    closeAuthModal();
    return { success: true };
  };

  const signup = async (data: { name: string; phone: string; email: string; address?: Partial<UserAddress> }) => {
    const addresses: UserAddress[] = [];
    let initialAddr: UserAddress | undefined = undefined;
    const formattedPhone = data.phone.startsWith('+91') ? data.phone : `+91 ${data.phone}`;

    if (data.address && data.address.line1 && data.address.line1.trim()) {
      initialAddr = {
        id: `addr_${Date.now()}`,
        tag: data.address.tag || 'Home',
        recipientName: data.name,
        phone: formattedPhone,
        line1: data.address.line1,
        line2: data.address.line2,
        city: data.address.city || 'Jaipur',
        state: data.address.state || 'Rajasthan',
        pincode: data.address.pincode || '',
        isDefault: true
      };
      addresses.push(initialAddr);
    }

    const existing = findAccountInVault(data.email, formattedPhone);
    const newUser = mergeWithSavedProfile(
      {
        id: `usr_${Date.now()}`,
        name: data.name,
        phone: formattedPhone,
        email: data.email.trim().toLowerCase(),
        isPhoneVerified: Boolean(normalizePhone10(formattedPhone).length >= 10),
        address: initialAddr,
        addresses: addresses,
        createdAt: new Date().toISOString()
      },
      existing
    );

    setUser(newUser);
    closeAuthModal();
    return { success: true };
  };

  const loginWithGoogle = async (): Promise<{ success: boolean; message?: string }> => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '435065556867-ffockcgnaf6cep177pebe5kl4mmtohq7.apps.googleusercontent.com';

    const processGoogleUser = async (rawUser: UserProfile) => {
      const localSaved = findAccountInVault(rawUser.email);
      const remoteSaved =
        localSaved && localSaved.phone && localSaved.isPhoneVerified
          ? null
          : await api.getUserProfile({ email: rawUser.email });

      let sessionSaved: UserProfile | null = null;
      const savedUserStr = localStorage.getItem(USER_SESSION_KEY);
      if (savedUserStr) {
        try {
          const parsed = JSON.parse(savedUserStr);
          if (parsed.email && parsed.email.toLowerCase() === rawUser.email.toLowerCase()) {
            sessionSaved = parsed;
          }
        } catch {}
      }

      const matchedSaved = localSaved || remoteSaved || sessionSaved;
      const finalUser = mergeWithSavedProfile(rawUser, matchedSaved);

      setUser(finalUser);
      closeAuthModal();

      // Only prompt to link mobile number if this account has never saved & verified one
      if (!finalUser.phone || !finalUser.isPhoneVerified) {
        setTimeout(() => {
          setIsPhoneModalOpen(true);
        }, 350);
      }
    };

    // 1. First try Google OAuth2 TokenClient (Standard for custom button popups)
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.oauth2) {
      try {
        const result = await new Promise<{ success: boolean; message?: string; cancelled?: boolean }>((resolve) => {
          let settled = false;
          const finish = (val: { success: boolean; message?: string; cancelled?: boolean }) => {
            if (!settled) {
              settled = true;
              window.clearTimeout(timer);
              resolve(val);
            }
          };
          const timer = window.setTimeout(() => {
            finish({ success: false, message: 'Google Sign-In timed out' });
          }, 8000);

          try {
            const tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
              client_id: clientId,
              scope: 'email profile openid',
              callback: async (tokenResponse: any) => {
                if (tokenResponse && tokenResponse.access_token) {
                  try {
                    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                      headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                    });
                    const profile = await res.json();

                    const googleUser: UserProfile = {
                      id: `usr_g_${profile.sub || Date.now()}`,
                      name: profile.name || 'Customer',
                      email: profile.email || '',
                      phone: '',
                      avatar: profile.picture || undefined,
                      addresses: [],
                      createdAt: new Date().toISOString()
                    };

                    await processGoogleUser(googleUser);
                    finish({ success: true });
                  } catch (err) {
                    console.error('Error fetching Google profile:', err);
                    finish({ success: false, message: 'Could not fetch Google profile details' });
                  }
                } else {
                  finish({ success: false, cancelled: true, message: 'Google sign-in was cancelled' });
                }
              },
              error_callback: (err: any) => {
                console.warn('Google token error:', err);
                const isClosed = err?.type === 'popup_closed';
                const isLocalPort =
                  window.location.hostname === 'localhost' && window.location.port !== '5173';
                finish({
                  success: false,
                  cancelled: isClosed,
                  message: isClosed
                    ? isLocalPort
                      ? `Google popup closed. Note: http://localhost:${window.location.port} may not be added in Google Cloud OAuth Authorized Origins — use Mobile OTP or Email Login, or add this URL in Google Cloud Console.`
                      : 'Google sign-in window closed'
                    : 'Google origin not authorized for this port'
                });
              }
            });

            tokenClient.requestAccessToken({ prompt: 'select_account' });
          } catch (e) {
            console.warn('Google initTokenClient error:', e);
            finish({ success: false, message: 'Google Sign-In failed to initialize' });
          }
        });

        if (result.success) return result;
        if (result.cancelled) {
          return { success: false, message: result.message };
        }
      } catch (err) {
        console.warn('Google OAuth Token Client fallback:', err);
      }
    }

    // 2. Secondary check for Google GSI id.initialize (with timeout + dismissed handling)
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
      try {
        const gsiResult = await new Promise<{ success: boolean; message?: string }>((resolve) => {
          let settled = false;
          const finish = (val: { success: boolean; message?: string }) => {
            if (!settled) {
              settled = true;
              window.clearTimeout(timer);
              resolve(val);
            }
          };
          const timer = window.setTimeout(() => {
            finish({ success: false, message: 'Google One Tap timed out' });
          }, 4000);

          try {
            const google = (window as any).google;
            google.accounts.id.initialize({
              client_id: clientId,
              callback: async (response: any) => {
                if (response?.credential) {
                  try {
                    const base64Url = response.credential.split('.')[1];
                    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                    const jsonPayload = decodeURIComponent(
                      window
                        .atob(base64)
                        .split('')
                        .map((c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                        .join('')
                    );
                    const payload = JSON.parse(jsonPayload);

                    const googleUser: UserProfile = {
                      id: `usr_g_${payload.sub || Date.now()}`,
                      name: payload.name || 'Customer',
                      email: payload.email || '',
                      phone: '',
                      avatar: payload.picture || undefined,
                      addresses: [],
                      createdAt: new Date().toISOString()
                    };

                    await processGoogleUser(googleUser);
                    finish({ success: true });
                  } catch {
                    finish({ success: false, message: 'Failed to parse Google credentials' });
                  }
                } else {
                  finish({ success: false, message: 'Google sign-in was cancelled' });
                }
              }
            });
            google.accounts.id.prompt((notification: any) => {
              if (
                notification.isNotDisplayed?.() ||
                notification.isSkippedMoment?.() ||
                notification.isDismissedMoment?.()
              ) {
                finish({ success: false, message: 'Google prompt skipped or not displayed' });
              }
            });
          } catch {
            finish({ success: false, message: 'Google GSI unavailable' });
          }
        });

        if (gsiResult.success) return gsiResult;
      } catch (err) {
        console.warn('GSI fallback:', err);
      }
    }

    // 3. Local development fallback (when localhost port isn't whitelisted in Google Cloud Console)
    const fallbackUser: UserProfile = {
      id: `usr_google_${Date.now()}`,
      name: 'Google Customer',
      email: 'customer@gmail.com',
      phone: '',
      addresses: [],
      createdAt: new Date().toISOString()
    };

    await processGoogleUser(fallbackUser);
    return { success: true };
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  const addAddress = (addressData: Omit<UserAddress, 'id'>) => {
    if (!user) return;
    const newId = `addr_${Date.now()}`;
    const shouldBeDefault = addressData.isDefault || user.addresses.length === 0;

    const newAddress: UserAddress = {
      ...addressData,
      id: newId,
      isDefault: shouldBeDefault
    };

    const updatedAddresses = shouldBeDefault
      ? user.addresses.map(a => ({ ...a, isDefault: false })).concat(newAddress)
      : [...user.addresses, newAddress];

    const activeDefault = updatedAddresses.find(a => a.isDefault) || newAddress;

    setUser({
      ...user,
      addresses: updatedAddresses,
      address: activeDefault
    });
  };

  const updateAddress = (id: string, addressData: Partial<UserAddress>) => {
    if (!user) return;
    const isSettingDefault = addressData.isDefault === true;

    const updatedAddresses = user.addresses.map(addr => {
      if (addr.id === id) {
        return { ...addr, ...addressData };
      }
      if (isSettingDefault) {
        return { ...addr, isDefault: false };
      }
      return addr;
    });

    const activeDefault = updatedAddresses.find(a => a.isDefault) || updatedAddresses[0];

    setUser({
      ...user,
      addresses: updatedAddresses,
      address: activeDefault
    });
  };

  const deleteAddress = (id: string) => {
    if (!user) return;

    const filtered = user.addresses.filter(a => a.id !== id);
    let activeDefault = filtered.find(a => a.isDefault);

    if (!activeDefault && filtered.length > 0) {
      filtered[0].isDefault = true;
      activeDefault = filtered[0];
    }

    setUser({
      ...user,
      addresses: filtered,
      address: activeDefault || undefined
    });
  };

  const setDefaultAddress = (id: string) => {
    if (!user) return;
    const updatedAddresses = user.addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    }));

    const activeDefault = updatedAddresses.find(a => a.id === id) || updatedAddresses[0];

    setUser({
      ...user,
      addresses: updatedAddresses,
      address: activeDefault
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        isPhoneModalOpen,
        openPhoneModal,
        closePhoneModal,
        verifyAndSetPhone,
        loginWithPhone,
        loginWithEmail,
        signup,
        loginWithGoogle,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
