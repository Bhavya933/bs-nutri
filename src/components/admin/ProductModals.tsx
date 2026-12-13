import React from 'react';
import { Edit, Image as ImageIcon, Plus, PlusCircle, Trash2, Upload, X } from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { DashboardThemeTokens } from './adminThemes';

export const PRESET_PRODUCT_IMAGES = [
  { label: 'Pure Cow Ghee', url: '/assets/images/products/Cow Ghee/Artboard 2.webp' },
  { label: 'Yellow Mustard Oil', url: '/assets/images/products/Yellow Mustred/Artboard 1.webp' },
  { label: 'Black Mustard Oil', url: '/assets/images/products/Black mustred/Artboard 1.webp' },
  { label: 'Virgin Coconut Oil', url: '/assets/images/products/Coconut oil/Artboard 3.webp' },
  { label: 'Groundnut Oil', url: '/assets/images/products/Groundnut oil/Artboard 1.webp' },
  { label: 'Black Sesame Oil', url: '/assets/images/products/Sesame oil/Artboard 1.webp' }
];

export interface EditableVariantInput {
  id?: string;
  size: string;
  packaging?: string;
  price: number;
  originalPrice: number;
  saveText?: string;
  badge?: string;
}

export interface NewProductFormState {
  name: string;
  shortName: string;
  category: string;
  categorySlug: string;
  subtitle: string;
  description: string;
  image: string;
  perks: string;
  tag: string;
  tagColor: 'gold' | 'green' | 'amber' | 'teal';
  variants: EditableVariantInput[];
  paymentOptions: {
    cod: boolean;
    online: boolean;
  };
}

const PACKAGING_OPTIONS = [
  'Glass Jar',
  'Plastic Jar',
  'Glass Bottle',
  'Plastic Bottle',
  'Tin / Can',
  'Stand-Up Pouch',
  'Combo Pack',
  'None / Custom'
];

const SIZE_SUGGESTIONS = ['200 ml', '250 gm', '500 gm', '500 ml', '1 Kg', '1 Litre', '2 Litre', '5 Litre'];

function splitSizeAndPackaging(rawSize: string, explicitPkg?: string): { baseSize: string; packaging: string } {
  if (explicitPkg) {
    const cleanedBase = rawSize.replace(` • ${explicitPkg}`, '').trim();
    return { baseSize: cleanedBase, packaging: explicitPkg };
  }
  if (rawSize.includes('•')) {
    const [left, right] = rawSize.split('•').map((s) => s.trim());
    return { baseSize: left || rawSize, packaging: right || '' };
  }
  const matchedPkg = PACKAGING_OPTIONS.find(
    (opt) => opt !== 'None / Custom' && rawSize.toLowerCase().includes(opt.toLowerCase())
  );
  if (matchedPkg) {
    const base = rawSize.replace(new RegExp(matchedPkg, 'i'), '').replace(/[()-]/g, ' ').trim();
    return { baseSize: base || rawSize, packaging: matchedPkg };
  }
  return { baseSize: rawSize, packaging: '' };
}

function formatVariantLabel(baseSize: string, packaging: string): string {
  const cleanSize = baseSize.trim();
  const cleanPkg = packaging === 'None / Custom' ? '' : packaging.trim();
  if (!cleanPkg) return cleanSize;
  if (!cleanSize) return cleanPkg;
  return `${cleanSize} • ${cleanPkg}`;
}

interface VariantRowsEditorProps {
  theme: DashboardThemeTokens;
  variants: EditableVariantInput[];
  onChange: (next: EditableVariantInput[]) => void;
}

const VariantRowsEditor: React.FC<VariantRowsEditorProps> = ({ theme, variants, onChange }) => (
  <div className={`space-y-2 pt-2 border-t ${theme.cardBorder}`}>
    <div className="flex items-center justify-between">
      <label className={`font-bold uppercase tracking-wider text-[11px] ${theme.bodyText}`}>
        Variants: Weight / Size, Packaging (Glass / Plastic), Price &amp; MRP
      </label>
      <button
        type="button"
        onClick={() => {
          onChange([
            ...variants,
            {
              id: `v-${Date.now()}`,
              size: '500 gm • Glass Jar',
              packaging: 'Glass Jar',
              price: 899,
              originalPrice: 1100,
              saveText: '18% OFF'
            }
          ]);
        }}
        className={`${theme.accentSoftText} text-xs font-bold flex items-center gap-1 cursor-pointer`}
      >
        <Plus size={13} />
        <span>Add Variant</span>
      </button>
    </div>

    <datalist id="bs-nutri-size-presets">
      {SIZE_SUGGESTIONS.map((s) => (
        <option key={s} value={s} />
      ))}
    </datalist>

    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
      {variants.map((v, idx) => {
        const original = v.originalPrice || v.price;
        const discountPct =
          original > v.price ? Math.round(((original - v.price) / original) * 100) : 0;
        const { baseSize, packaging } = splitSizeAndPackaging(v.size, v.packaging);

        return (
          <div
            key={v.id || idx}
            className={`${theme.cardMutedBg} p-2.5 rounded-xl border ${theme.cardBorder} grid grid-cols-12 gap-2 items-center`}
          >
            <div className="col-span-6 sm:col-span-3">
              <label className={`text-[10px] block font-semibold ${theme.mutedText}`}>
                Size / Weight
              </label>
              <input
                type="text"
                list="bs-nutri-size-presets"
                required
                placeholder="e.g. 500 gm"
                value={baseSize}
                onChange={(e) => {
                  const copy = [...variants];
                  const nextBase = e.target.value;
                  copy[idx] = {
                    ...copy[idx],
                    packaging,
                    size: formatVariantLabel(nextBase, packaging)
                  };
                  onChange(copy);
                }}
                className={`w-full px-2 py-1.5 ${theme.inputBg} border ${theme.inputBorder} rounded-lg ${theme.inputText} font-bold text-xs`}
              />
            </div>

            <div className="col-span-6 sm:col-span-3">
              <label className={`text-[10px] block font-semibold ${theme.mutedText}`}>
                Packaging
              </label>
              <select
                value={packaging || 'None / Custom'}
                onChange={(e) => {
                  const copy = [...variants];
                  const nextPkg = e.target.value === 'None / Custom' ? '' : e.target.value;
                  copy[idx] = {
                    ...copy[idx],
                    packaging: nextPkg,
                    size: formatVariantLabel(baseSize, nextPkg)
                  };
                  onChange(copy);
                }}
                className={`w-full px-2 py-1.5 ${theme.selectBg} border ${theme.inputBorder} rounded-lg font-bold text-xs`}
              >
                {PACKAGING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-4 sm:col-span-2">
              <label className={`text-[10px] block font-semibold ${theme.mutedText}`}>Price (₹)</label>
              <input
                type="number"
                required
                value={v.price}
                onChange={(e) => {
                  const copy = [...variants];
                  const p = Number(e.target.value);
                  const mrp = copy[idx].originalPrice || p;
                  const saveText =
                    mrp > p ? `${Math.round(((mrp - p) / mrp) * 100)}% OFF` : '';
                  copy[idx] = { ...copy[idx], price: p, saveText };
                  onChange(copy);
                }}
                className={`w-full px-2 py-1.5 ${theme.inputBg} border ${theme.inputBorder} rounded-lg ${theme.accentSoftText} font-bold text-xs`}
              />
            </div>

            <div className="col-span-4 sm:col-span-2">
              <label className={`text-[10px] block font-semibold ${theme.mutedText}`}>MRP (₹)</label>
              <input
                type="number"
                required
                value={v.originalPrice || v.price}
                onChange={(e) => {
                  const copy = [...variants];
                  const mrp = Number(e.target.value);
                  const p = copy[idx].price;
                  const saveText =
                    mrp > p ? `${Math.round(((mrp - p) / mrp) * 100)}% OFF` : '';
                  copy[idx] = { ...copy[idx], originalPrice: mrp, saveText };
                  onChange(copy);
                }}
                className={`w-full px-2 py-1.5 ${theme.inputBg} border ${theme.inputBorder} rounded-lg ${theme.inputText} text-xs`}
              />
            </div>

            <div className="col-span-3 sm:col-span-1">
              <label className={`text-[10px] block font-bold ${theme.accentSoftText}`}>Disc%</label>
              <input
                type="number"
                min={0}
                max={99}
                value={discountPct || 0}
                onChange={(e) => {
                  const copy = [...variants];
                  const disc = Math.min(99, Math.max(0, Number(e.target.value)));
                  const mrp = copy[idx].originalPrice || copy[idx].price;
                  const p = disc === 0 ? mrp : Math.max(1, Math.round(mrp * (1 - disc / 100)));
                  copy[idx] = {
                    ...copy[idx],
                    originalPrice: mrp,
                    price: p,
                    saveText: disc > 0 ? `${disc}% OFF` : ''
                  };
                  onChange(copy);
                }}
                className={`w-full px-1.5 py-1.5 ${theme.inputBg} border ${theme.accentBorder} rounded-lg ${theme.accentSoftText} font-black text-xs text-center`}
              />
            </div>

            <div className="col-span-1 flex items-end justify-end pt-3">
              {variants.length > 1 && (
                <button
                  type="button"
                  onClick={() => onChange(variants.filter((_, i) => i !== idx))}
                  className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-600 cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

interface ImageSelectorProps {
  theme: DashboardThemeTokens;
  imageUrl: string;
  onChange: (url: string) => void;
  onUploadFile: (file: File, onSuccess: (dataUrl: string) => void) => void;
}

const ProductImageSelector: React.FC<ImageSelectorProps> = ({
  theme,
  imageUrl,
  onChange,
  onUploadFile
}) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between">
      <label className={`block font-bold text-xs uppercase tracking-wider ${theme.bodyText}`}>
        Product Photo (Gallery, Desktop or Presets)
      </label>
      {imageUrl && (
        <span className={`text-[10px] font-bold ${theme.accentSoftText}`}>✓ Photo Selected</span>
      )}
    </div>

    <div
      className={`p-3.5 rounded-2xl border border-dashed ${theme.accentBorder} ${theme.cardMutedBg} flex flex-col sm:flex-row items-center gap-4`}
    >
      <div
        className={`relative w-20 h-20 rounded-xl overflow-hidden ${theme.inputBg} border ${theme.cardBorder} shrink-0 flex items-center justify-center`}
      >
        {imageUrl ? (
          <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <ImageIcon size={28} className={theme.mutedText} />
        )}
      </div>

      <div className="flex-1 text-center sm:text-left space-y-1">
        <p className={`text-xs font-bold flex items-center justify-center sm:justify-start gap-1.5 ${theme.headingText}`}>
          <Upload size={14} className={theme.accentSoftText} />
          <span>Upload from Mobile Gallery or Desktop</span>
        </p>
        <p className={`text-[11px] ${theme.mutedText}`}>
          Select JPG, PNG, or WebP — auto-optimized for fast storefront loading.
        </p>
      </div>

      <label
        className={`px-4 py-2.5 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-extrabold text-xs rounded-xl shadow cursor-pointer flex items-center gap-2 whitespace-nowrap`}
      >
        <Upload size={15} />
        <span>Upload Photo</span>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUploadFile(file, onChange);
          }}
        />
      </label>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
      {PRESET_PRODUCT_IMAGES.map((img) => (
        <button
          key={img.url}
          type="button"
          onClick={() => onChange(img.url)}
          className={`p-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
            imageUrl === img.url
              ? `${theme.accentBorder} ${theme.accentSoftBg} ring-1 ring-current`
              : `${theme.cardBorder} ${theme.cardMutedBg}`
          }`}
        >
          <img src={img.url} alt={img.label} loading="lazy" decoding="async" className="w-12 h-12 rounded-lg object-cover" />
          <span className={`text-[10px] truncate w-full text-center leading-tight ${theme.bodyText}`}>
            {img.label}
          </span>
        </button>
      ))}
    </div>

    <input
      type="text"
      value={imageUrl}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Or paste custom image path/URL"
      className={`w-full px-3.5 py-2 ${theme.inputBg} border ${theme.inputBorder} rounded-xl text-xs ${theme.inputText} font-mono focus:outline-none`}
    />
  </div>
);

interface PaymentOptionsSelectorProps {
  theme: DashboardThemeTokens;
  value?: { cod: boolean; online: boolean };
  onChange: (next: { cod: boolean; online: boolean }) => void;
}

const PaymentOptionsSelector: React.FC<PaymentOptionsSelectorProps> = ({
  theme,
  value,
  onChange
}) => {
  const cod = value?.cod ?? true;

  return (
    <div className={`pt-2 border-t ${theme.cardBorder} space-y-2`}>
      <label className={`font-bold uppercase tracking-wider text-[11px] block ${theme.bodyText}`}>
        Allowed Payment Options for This Product
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ cod: true, online: true })}
          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
            cod
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700'
              : `${theme.cardMutedBg} ${theme.cardBorder} ${theme.mutedText}`
          }`}
        >
          <span className="font-bold text-xs">💵 + 💳 COD &amp; Online Payment</span>
          <span className="text-[10px] font-black">{cod ? 'ACTIVE' : 'SELECT'}</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ cod: false, online: true })}
          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
            !cod
              ? 'bg-sky-500/15 border-sky-500/40 text-sky-700'
              : `${theme.cardMutedBg} ${theme.cardBorder} ${theme.mutedText}`
          }`}
        >
          <span className="font-bold text-xs">💳 Online Payment Only</span>
          <span className="text-[10px] font-black">{!cod ? 'ACTIVE' : 'SELECT'}</span>
        </button>
      </div>
    </div>
  );
};

interface EditProductModalProps {
  isOpen: boolean;
  theme: DashboardThemeTokens;
  product: Product | null;
  onChange: (product: Product) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onUploadFile: (file: File, onSuccess: (dataUrl: string) => void) => void;
}

export const EditProductModal: React.FC<EditProductModalProps> = React.memo(({
  isOpen,
  theme,
  product,
  onChange,
  onClose,
  onSubmit,
  onUploadFile
}) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className={`${theme.modalBg} border ${theme.cardBorder} rounded-3xl p-6 max-w-2xl w-full shadow-2xl my-8 relative max-h-[90vh] overflow-y-auto`}
      >
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl ${theme.cardMutedBg} ${theme.mutedText} cursor-pointer`}
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <span className={`p-2 rounded-xl ${theme.accentSoftBg} ${theme.accentSoftText}`}>
            <Edit size={18} />
          </span>
          <div>
            <h3 className={`font-heading font-black text-lg ${theme.headingText}`}>
              Edit Product &amp; Pricing
            </h3>
            <p className={`text-xs ${theme.mutedText}`}>
              Update product details, category, photos, and variant pricing
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <div>
            <label className={`block font-bold mb-1 ${theme.bodyText}`}>Product Full Name</label>
            <input
              type="text"
              required
              value={product.name}
              onChange={(e) => onChange({ ...product, name: e.target.value })}
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-bold focus:outline-none`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`block font-bold mb-1 ${theme.bodyText}`}>Short Name</label>
              <input
                type="text"
                value={product.shortName || ''}
                onChange={(e) => onChange({ ...product, shortName: e.target.value })}
                className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-bold focus:outline-none`}
              />
            </div>
            <div>
              <label className={`block font-bold mb-1 ${theme.bodyText}`}>Category</label>
              <select
                value={product.category}
                onChange={(e) => {
                  const cat = e.target.value;
                  const isOil = cat.toLowerCase().includes('oil');
                  const slug = isOil ? 'oils' : cat.toLowerCase().includes('combo') ? 'combos' : 'ghee';
                  onChange({ ...product, category: cat, categorySlug: slug });
                }}
                className={`w-full px-3.5 py-2.5 ${theme.selectBg} border ${theme.inputBorder} rounded-xl font-bold focus:outline-none`}
              >
                <option value="A2 Vedic Desi Ghee">A2 Vedic Desi Ghee</option>
                <option value="Wood-Pressed Oils">Wood-Pressed Oils</option>
                <option value="Value Combos">Value Combos</option>
              </select>
            </div>
          </div>

          <div>
            <label className={`block font-bold mb-1 ${theme.bodyText}`}>Subtitle / Highlight</label>
            <input
              type="text"
              value={product.subtitle || ''}
              onChange={(e) => onChange({ ...product, subtitle: e.target.value })}
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} focus:outline-none`}
            />
          </div>

          <ProductImageSelector
            theme={theme}
            imageUrl={product.image}
            onChange={(url) => onChange({ ...product, image: url })}
            onUploadFile={onUploadFile}
          />

          <div>
            <label className={`block font-bold mb-1 ${theme.bodyText}`}>Description</label>
            <textarea
              rows={3}
              value={product.description || ''}
              onChange={(e) => onChange({ ...product, description: e.target.value })}
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} focus:outline-none resize-none`}
            />
          </div>

          <VariantRowsEditor
            theme={theme}
            variants={product.variants}
            onChange={(nextVars) =>
              onChange({
                ...product,
                variants: nextVars.map((v, i) => ({
                  id: v.id || `v-${i + 1}`,
                  size: v.size,
                  packaging: v.packaging,
                  price: v.price,
                  originalPrice: v.originalPrice,
                  saveText: v.saveText || '',
                  badge: v.badge
                }))
              })
            }
          />

          <PaymentOptionsSelector
            theme={theme}
            value={product.paymentOptions}
            onChange={(nextPay) => onChange({ ...product, paymentOptions: nextPay })}
          />

          <div className={`pt-3 border-t ${theme.cardBorder} flex gap-2`}>
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 py-2.5 rounded-xl border ${theme.cardBorder} ${theme.bodyText} font-bold cursor-pointer`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`flex-1 py-2.5 rounded-xl ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black cursor-pointer shadow-md`}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

export type ProductTemplateType = 'ghee' | 'mustard' | 'coconut' | 'groundnut' | 'sesame' | 'combo';

interface AddProductModalProps {
  isOpen: boolean;
  theme: DashboardThemeTokens;
  form: NewProductFormState;
  onChange: (form: NewProductFormState) => void;
  onApplyTemplate: (type: ProductTemplateType) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onUploadFile: (file: File, onSuccess: (dataUrl: string) => void) => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = React.memo(({
  isOpen,
  theme,
  form,
  onChange,
  onApplyTemplate,
  onClose,
  onSubmit,
  onUploadFile
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className={`${theme.modalBg} border ${theme.cardBorder} rounded-3xl p-6 max-w-2xl w-full shadow-2xl my-8 relative max-h-[90vh] overflow-y-auto`}
      >
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl ${theme.cardMutedBg} ${theme.mutedText} cursor-pointer`}
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <span className={`p-2 rounded-xl ${theme.accentSoftBg} ${theme.accentSoftText}`}>
            <PlusCircle size={18} />
          </span>
          <div>
            <h3 className={`font-heading font-black text-lg ${theme.headingText}`}>
              Add New Product to Store
            </h3>
            <p className={`text-xs ${theme.mutedText}`}>
              Fill in the details below or apply a 1-click template.
            </p>
          </div>
        </div>

        <div className={`mb-4 ${theme.cardMutedBg} p-3 rounded-2xl border ${theme.cardBorder}`}>
          <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${theme.accentSoftText}`}>
            1-Click Product Templates:
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'ghee' as const, label: '🧈 A2 Desi Cow Ghee' },
              { id: 'mustard' as const, label: '🌻 Mustard Oil' },
              { id: 'coconut' as const, label: '🥥 Coconut Oil' },
              { id: 'groundnut' as const, label: '🥜 Groundnut Oil' },
              { id: 'sesame' as const, label: '🌿 Black Sesame Oil' },
              { id: 'combo' as const, label: '🎁 Ghee + Oil Combo' }
            ].map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onApplyTemplate(tpl.id)}
                className={`px-2.5 py-1 ${theme.accentSoftBg} border ${theme.accentBorder} ${theme.accentSoftText} rounded-lg text-xs font-bold cursor-pointer`}
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <div>
            <label className={`block font-bold mb-1 ${theme.bodyText}`}>
              Product Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Pure Desi Cow Ghee (A2 Bilona)"
              value={form.name}
              onChange={(e) => {
                const name = e.target.value;
                onChange({
                  ...form,
                  name,
                  shortName: form.shortName || name.slice(0, 24)
                });
              }}
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-bold focus:outline-none`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`block font-bold mb-1 ${theme.bodyText}`}>Short Name</label>
              <input
                type="text"
                placeholder="e.g. Pure Desi Cow Ghee"
                value={form.shortName}
                onChange={(e) => onChange({ ...form, shortName: e.target.value })}
                className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-bold focus:outline-none`}
              />
            </div>
            <div>
              <label className={`block font-bold mb-1 ${theme.bodyText}`}>Category</label>
              <select
                value={form.category}
                onChange={(e) => {
                  const cat = e.target.value;
                  const isOil = cat.toLowerCase().includes('oil');
                  const slug = isOil ? 'oils' : cat.toLowerCase().includes('combo') ? 'combos' : 'ghee';
                  onChange({ ...form, category: cat, categorySlug: slug });
                }}
                className={`w-full px-3.5 py-2.5 ${theme.selectBg} border ${theme.inputBorder} rounded-xl font-bold focus:outline-none`}
              >
                <option value="A2 Vedic Desi Ghee">A2 Vedic Desi Ghee</option>
                <option value="Wood-Pressed Oils">Wood-Pressed Oils</option>
                <option value="Value Combos">Value Combos</option>
              </select>
            </div>
          </div>

          <div>
            <label className={`block font-bold mb-1 ${theme.bodyText}`}>Subtitle / Key Highlight</label>
            <input
              type="text"
              placeholder="e.g. 100% Cold-Pressed in Village Wooden Kolhu"
              value={form.subtitle}
              onChange={(e) => onChange({ ...form, subtitle: e.target.value })}
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} focus:outline-none`}
            />
          </div>

          <ProductImageSelector
            theme={theme}
            imageUrl={form.image}
            onChange={(url) => onChange({ ...form, image: url })}
            onUploadFile={onUploadFile}
          />

          <div>
            <label className={`block font-bold mb-1 ${theme.bodyText}`}>Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => onChange({ ...form, description: e.target.value })}
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} focus:outline-none resize-none`}
            />
          </div>

          <VariantRowsEditor
            theme={theme}
            variants={form.variants}
            onChange={(nextVars) => onChange({ ...form, variants: nextVars })}
          />

          <PaymentOptionsSelector
            theme={theme}
            value={form.paymentOptions}
            onChange={(nextPay) => onChange({ ...form, paymentOptions: nextPay })}
          />

          <div className={`pt-3 border-t ${theme.cardBorder} flex gap-2`}>
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 py-3 rounded-xl border ${theme.cardBorder} ${theme.bodyText} font-bold cursor-pointer`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`flex-1 py-3 rounded-xl ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black cursor-pointer shadow-md text-xs`}
            >
              Publish Product Live to Store
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});
