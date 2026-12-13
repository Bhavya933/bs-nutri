import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Plus,
  Home,
  Building,
  Navigation,
  Check,
  Edit3,
  Trash2,
  X,
  Phone,
  ShieldCheck,
  Truck,
  ArrowRight,
  User,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useAuth, UserAddress } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import { getCurrentPositionAndAddress } from '../utils/geolocation';

export const AddressesPage: React.FC = () => {
  const { user, openAuthModal, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuth();

  // Address Modal State (Add or Edit)
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addressFormData, setAddressFormData] = useState({
    tag: 'Home' as 'Home' | 'Work' | 'Other',
    recipientName: '',
    phone: '',
    line1: '',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302021',
    isDefault: false
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleDetectLocation = async () => {
    setIsDetectingLocation(true);
    setLocationError(null);

    try {
      const detected = await getCurrentPositionAndAddress();
      setAddressFormData(prev => ({
        ...prev,
        line1: detected.line1 || prev.line1,
        city: detected.city || prev.city,
        state: detected.state || prev.state,
        pincode: detected.pincode || prev.pincode
      }));
      showToast('GPS coordinates resolved & filled!');
    } catch (err: any) {
      setLocationError(err.message || 'Could not fetch your location.');
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  if (!user) {
    return (
      <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans">
        <Breadcrumbs items={[{ label: 'My Account', path: '/profile' }, { label: 'Saved Addresses' }]} />
        <div className="max-w-md mx-auto px-4 pt-12 text-center">
          <div className="bg-white rounded-3xl p-8 border border-amber-200/80 shadow-xl">
            <div className="w-20 h-20 rounded-full bg-amber-50 border-2 border-[#00584B]/20 flex items-center justify-center text-[#00584B] mx-auto mb-5 shadow-sm">
              <MapPin size={38} />
            </div>
            <h2 className="font-serif font-black text-2xl text-[#00382B]">
              Saved Addresses
            </h2>
            <p className="text-xs text-gray-600 mt-2 mb-7 leading-relaxed font-medium">
              Please sign in to manage your saved delivery addresses and default shipping location.
            </p>
            <button
              onClick={() => openAuthModal('login')}
              className="w-full py-3.5 bg-[#00584B] hover:bg-[#00483E] text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <span>Log In to View Addresses</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleOpenAddAddress = () => {
    setEditingAddressId(null);
    setAddressFormData({
      tag: 'Home',
      recipientName: user.name || '',
      phone: user.phone || '',
      line1: '',
      city: 'Jaipur',
      state: 'Rajasthan',
      pincode: '302021',
      isDefault: (user.addresses?.length || 0) === 0
    });
    setAddressModalOpen(true);
  };

  const handleOpenEditAddress = (addr: UserAddress) => {
    setEditingAddressId(addr.id);
    setAddressFormData({
      tag: addr.tag,
      recipientName: addr.recipientName,
      phone: addr.phone,
      line1: addr.line1,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: addr.isDefault
    });
    setAddressModalOpen(true);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressFormData.line1.trim()) return;

    if (editingAddressId) {
      updateAddress(editingAddressId, addressFormData);
      showToast('Delivery address updated successfully!');
    } else {
      addAddress(addressFormData);
      showToast('New delivery address added successfully!');
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.85 } });
    }
    setAddressModalOpen(false);
  };

  const handleSetDefault = (id: string, label: string) => {
    setDefaultAddress(id);
    showToast(`"${label}" is now set as your active Default Address!`);
  };

  const handleDeleteAddress = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this delivery address?')) {
      deleteAddress(id);
      showToast('Address removed.');
    }
  };

  return (
    <div className="bg-transparent min-h-screen pb-24 font-sans text-gray-900 relative">
      <Breadcrumbs
        items={[
          { label: 'My Account', path: '/profile' },
          { label: 'Saved Addresses' }
        ]}
      />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed top-20 right-5 z-50 bg-[#00382B] text-amber-200 px-5 py-3 rounded-2xl shadow-xl border border-amber-400/40 flex items-center gap-2.5 text-xs font-bold animate-bounce">
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8">
        
        {/* Top Header Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#00382B] text-amber-300 flex items-center justify-center shrink-0 shadow-md">
              <MapPin size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-black text-2xl sm:text-3xl text-[#00382B]">
                  My Saved Delivery Addresses
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#00584B] font-bold text-xs">
                  {user.addresses?.length || 0} Locations
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Manage your home, workplace, and farm delivery locations. Select 1 default address for instant 1-click checkout.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleOpenAddAddress}
              className="w-full md:w-auto px-6 py-3.5 bg-[#00584B] hover:bg-[#00483E] text-white rounded-2xl font-serif font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 shrink-0 active:scale-95 cursor-pointer"
            >
              <Plus size={18} />
              <span>+ Add New Address</span>
            </button>
            <Link
              to="/profile"
              className="px-4 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl font-bold text-xs transition-colors shrink-0"
            >
              Back to Profile
            </Link>
          </div>
        </div>

        {/* Saved Addresses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Add New Address Action Card */}
          <div
            onClick={handleOpenAddAddress}
            className="rounded-3xl p-8 border-2 border-dashed border-amber-300 hover:border-[#00584B] bg-white/60 hover:bg-amber-50/50 transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-3 min-h-[260px] group shadow-xs hover:shadow-md"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber-100 group-hover:bg-[#00584B] text-amber-900 group-hover:text-amber-200 flex items-center justify-center transition-all shadow-xs group-hover:scale-110">
              <Plus size={28} />
            </div>
            <div>
              <span className="font-serif font-bold text-base text-[#00382B] block">
                Add Another Address
              </span>
              <span className="text-xs text-gray-500 max-w-xs block mt-1">
                Add a new home, office, or relative's address for gifting Vedic nutrition.
              </span>
            </div>
          </div>

          {/* User Saved Addresses Cards */}
          {user.addresses?.map((addr) => {
            const isDefault = addr.isDefault;
            return (
              <div
                key={addr.id}
                className={`relative rounded-3xl p-6 sm:p-7 border-2 transition-all flex flex-col justify-between min-h-[260px] ${
                  isDefault
                    ? 'border-[#00584B] bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/40 shadow-md ring-2 ring-[#00584B]/10'
                    : 'border-amber-200/80 bg-white hover:border-amber-400 shadow-sm'
                }`}
              >
                <div>
                  {/* Top Tag & Default Status Pill */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-gray-200 text-gray-800 text-xs font-bold shadow-2xs">
                      {addr.tag === 'Home' && <Home size={14} className="text-amber-700" />}
                      {addr.tag === 'Work' && <Building size={14} className="text-blue-700" />}
                      {addr.tag === 'Other' && <Navigation size={14} className="text-emerald-700" />}
                      <span>{addr.tag}</span>
                    </span>

                    {isDefault ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00584B] text-amber-200 text-xs font-bold shadow-xs">
                        <Check size={13} className="stroke-[3]" />
                        <span>Default Address</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetDefault(addr.id, addr.recipientName || addr.tag)}
                        className="text-xs text-[#00584B] font-bold hover:underline cursor-pointer px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 hover:bg-emerald-100 transition-colors"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>

                  {/* Recipient details */}
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#00382B]">
                    {addr.recipientName}
                  </h3>
                  <p className="text-xs font-semibold text-gray-600 mt-1 flex items-center gap-1.5">
                    <Phone size={13} className="text-gray-400" /> {addr.phone}
                  </p>

                  {/* Address lines */}
                  <p className="text-xs sm:text-sm text-gray-700 mt-3 leading-relaxed">
                    {addr.line1}
                  </p>
                  <p className="text-xs font-bold text-[#00382B] mt-1.5">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                </div>

                {/* Card Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-gray-200/70 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleOpenEditAddress(addr)}
                      className="text-[#00584B] font-bold flex items-center gap-1 hover:underline cursor-pointer py-1"
                    >
                      <Edit3 size={14} />
                      <span>Edit</span>
                    </button>
                    {user.addresses.length > 1 && (
                      <button
                        onClick={(e) => handleDeleteAddress(addr.id, e)}
                        className="text-rose-600 font-bold flex items-center gap-1 hover:underline cursor-pointer py-1"
                        title="Delete Address"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  {!isDefault && (
                    <button
                      onClick={() => handleSetDefault(addr.id, addr.recipientName || addr.tag)}
                      className="px-3.5 py-1.5 bg-[#00382B] text-amber-200 rounded-xl text-xs font-bold hover:bg-[#00483E] transition-colors shadow-2xs"
                    >
                      Use as Default
                    </button>
                  )}
                </div>
              </div>
            );
          })}

        </div>

      </div>

      {/* ADD / EDIT ADDRESS MODAL */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-amber-200 shadow-2xl relative">
            <button
              onClick={() => setAddressModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#00382B] text-amber-300 flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#00382B]">
                  {editingAddressId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
                </h3>
                <p className="text-xs text-gray-500">
                  Save a delivery location for quick doorstep parcel dispatch
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-4 text-xs">
              {/* Tag Selector */}
              <div>
                <label className="text-[11px] font-bold text-gray-700 block mb-1.5">Address Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Home', 'Work', 'Other'] as const).map((tag) => (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => setAddressFormData({ ...addressFormData, tag })}
                      className={`py-2 px-3 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        addressFormData.tag === tag
                          ? 'bg-[#00382B] text-amber-300 border-[#00382B] shadow-xs'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {tag === 'Home' && <Home size={13} />}
                      {tag === 'Work' && <Building size={13} />}
                      {tag === 'Other' && <Navigation size={13} />}
                      <span>{tag}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1">Recipient Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bhavya Kumawat"
                    value={addressFormData.recipientName}
                    onChange={(e) => setAddressFormData({ ...addressFormData, recipientName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00382B]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 91234 56789"
                    value={addressFormData.phone}
                    onChange={(e) => setAddressFormData({ ...addressFormData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00382B]"
                  />
                </div>
              </div>

              {/* Street Address */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="text-[11px] font-bold text-gray-700">Street Address, Flat / House No., Landmark *</label>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={isDetectingLocation}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#00584B] hover:text-[#00483E] bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-lg transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                    title="Auto-fill address from GPS location"
                  >
                    {isDetectingLocation ? (
                      <>
                        <Loader2 size={11} className="animate-spin text-[#00584B]" />
                        <span>Detecting...</span>
                      </>
                    ) : (
                      <>
                        <Navigation size={11} className="text-[#00584B]" />
                        <span>📍 Auto-Detect</span>
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="House / Flat No., Society / Street Name, Landmark"
                  value={addressFormData.line1}
                  onChange={(e) => setAddressFormData({ ...addressFormData, line1: e.target.value })}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00584B]"
                />
                {locationError && (
                  <p className="text-[10px] text-rose-600 font-medium mt-1">⚠️ {locationError}</p>
                )}
              </div>

              {/* City, State, Pincode */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={addressFormData.city}
                    onChange={(e) => setAddressFormData({ ...addressFormData, city: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00382B]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={addressFormData.state}
                    onChange={(e) => setAddressFormData({ ...addressFormData, state: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00382B]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    placeholder="302021"
                    value={addressFormData.pincode}
                    onChange={(e) => setAddressFormData({ ...addressFormData, pincode: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00382B]"
                  />
                </div>
              </div>

              {/* Set as default checkbox */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="defaultAddressCheck"
                  checked={addressFormData.isDefault}
                  onChange={(e) => setAddressFormData({ ...addressFormData, isDefault: e.target.checked })}
                  className="w-4 h-4 text-[#00382B] rounded border-gray-300 focus:ring-[#00382B] cursor-pointer"
                />
                <label htmlFor="defaultAddressCheck" className="text-xs text-gray-700 font-medium cursor-pointer">
                  Set as my <strong className="text-[#00382B]">Default Delivery Address</strong>
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setAddressModalOpen(false)}
                  className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00382B] hover:bg-[#00483E] text-amber-200 rounded-xl font-bold shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  {editingAddressId ? 'Save Changes' : 'Add Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
