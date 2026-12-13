import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { api } from './services/api';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SmoothScroll } from './components/SmoothScroll';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { LabModal } from './components/LabModal';
import { AuthModal } from './components/AuthModal';
import { PhoneVerificationModal } from './components/PhoneVerificationModal';
import { FloatingActions } from './components/FloatingActions';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CreativeOrganicBackground } from './components/CreativeOrganicBackground';
import { CanonicalManager } from './components/CanonicalManager';

// Eager load HomePage for instantaneous initial render
import { HomePage } from './pages/HomePage';

// Code-split all other pages to eliminate initial JS payload & boost performance
const ShopPage = lazy(() => import('./pages/ShopPage').then(m => ({ default: m.ShopPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const StoryPage = lazy(() => import('./pages/StoryPage').then(m => ({ default: m.StoryPage })));
const QualityPage = lazy(() => import('./pages/QualityPage').then(m => ({ default: m.QualityPage })));
const RecipesPage = lazy(() => import('./pages/RecipesPage').then(m => ({ default: m.RecipesPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then(m => ({ default: m.FaqPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage').then(m => ({ default: m.TrackOrderPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const OrdersPage = lazy(() => import('./pages/OrdersPage').then(m => ({ default: m.OrdersPage })));
const AddressesPage = lazy(() => import('./pages/AddressesPage').then(m => ({ default: m.AddressesPage })));
const AuthPage = lazy(() => import('./pages/AuthPage').then(m => ({ default: m.AuthPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));
const ShippingPolicyPage = lazy(() => import('./pages/ShippingPolicyPage').then(m => ({ default: m.ShippingPolicyPage })));
const RefundPolicyPage = lazy(() => import('./pages/RefundPolicyPage').then(m => ({ default: m.RefundPolicyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then(m => ({ default: m.TermsPage })));
const SitemapPage = lazy(() => import('./pages/SitemapPage').then(m => ({ default: m.SitemapPage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));

const PageLoaderFallback = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
    <div className="w-9 h-9 border-3 border-amber-200 border-t-[#00584B] rounded-full animate-spin" />
    <span className="text-xs font-semibold text-brand-darkest/60 tracking-wider uppercase">Loading BS Nutri...</span>
  </div>
);

const ProtectedCustomerRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    const target = `${location.pathname}${location.search}`;
    return <Navigate to={`/login?redirect=${encodeURIComponent(target)}`} replace />;
  }
  return children;
};

function AppContent() {
  const [isLabModalOpen, setIsLabModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    api.warmup();
  }, []);

  // Determine if on isolated Admin / Owner portal
  const isAdminRoute = location.pathname === '/admin' || location.pathname === '/owner';

  if (isAdminRoute) {
    return (
      <div className="min-h-screen">
        <Suspense fallback={<PageLoaderFallback />}>
          <Routes>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/owner" element={<AdminDashboardPage />} />
          </Routes>
        </Suspense>
      </div>
    );
  }

  return (
    <SmoothScroll>
      <ScrollToTop />
      <CanonicalManager />
      <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-brand-darkest selection:bg-gold selection:text-brand-darkest relative">
        {/* Creative Organic Background with Artisanal Khadi Texture & Botanical Motifs */}
        <CreativeOrganicBackground />

        {/* Sticky Glass Navbar */}
        <Navbar onOpenLabModal={() => setIsLabModalOpen(true)} />

        {/* Main Multi-Page Route Content */}
        <main className="flex-1 pb-16 lg:pb-0 relative z-1">
          <Suspense fallback={<PageLoaderFallback />}>
            <Routes>
              <Route path="/" element={<HomePage onOpenLabModal={() => setIsLabModalOpen(true)} />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage onOpenLabModal={() => setIsLabModalOpen(true)} />} />
              <Route path="/our-story" element={<StoryPage />} />
              <Route path="/about" element={<StoryPage />} />
              <Route path="/quality" element={<QualityPage onOpenLabModal={() => setIsLabModalOpen(true)} />} />
              <Route path="/quality-reports" element={<QualityPage onOpenLabModal={() => setIsLabModalOpen(true)} />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/checkout" element={<ProtectedCustomerRoute><CheckoutPage /></ProtectedCustomerRoute>} />
              <Route path="/track-order" element={<ProtectedCustomerRoute><TrackOrderPage /></ProtectedCustomerRoute>} />
              <Route path="/orders" element={<ProtectedCustomerRoute><OrdersPage /></ProtectedCustomerRoute>} />
              <Route path="/my-orders" element={<ProtectedCustomerRoute><OrdersPage /></ProtectedCustomerRoute>} />
              <Route path="/profile" element={<ProtectedCustomerRoute><ProfilePage /></ProtectedCustomerRoute>} />
              <Route path="/account" element={<ProtectedCustomerRoute><ProfilePage /></ProtectedCustomerRoute>} />
              <Route path="/addresses" element={<ProtectedCustomerRoute><AddressesPage /></ProtectedCustomerRoute>} />
              <Route path="/saved-addresses" element={<ProtectedCustomerRoute><AddressesPage /></ProtectedCustomerRoute>} />
              <Route path="/my-addresses" element={<ProtectedCustomerRoute><AddressesPage /></ProtectedCustomerRoute>} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/signup" element={<AuthPage />} />
              
              {/* Policies & Sitemap */}
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
              <Route path="/terms-of-service" element={<TermsPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
            </Routes>
          </Suspense>
        </main>

        {/* Footer */}
        <Footer />

        {/* App-like Mobile Bottom Navigation Bar */}
        <MobileBottomNav />

        {/* Global Slideover Cart Drawer */}
        <CartDrawer />

        {/* Global Auth Modal (Login / Signup) */}
        <AuthModal />

        {/* Mobile Number Link & Verification Modal (Triggered on Google Sign-In or profile prompt) */}
        <PhoneVerificationModal />

        {/* Lab Certificate Modal */}
        <LabModal
          isOpen={isLabModalOpen}
          onClose={() => setIsLabModalOpen(false)}
        />

        {/* Floating WhatsApp Action & Live Order Notifications */}
        <FloatingActions />
      </div>
    </SmoothScroll>
  );
}

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
