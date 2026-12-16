import React, { useState, useEffect } from 'react';
import {
  apiGetCategories,
  apiGetSubcategories,
  apiCreateProduct,
  apiUpdateProduct,
  apiUploadImage,
} from '../services/api';

interface AdminProductFormProps {
  initialProduct?: any | null;
  onClose: () => void;
  onSaved: () => void;
}

export const AdminProductForm: React.FC<AdminProductFormProps> = ({
  initialProduct,
  onClose,
  onSaved,
}) => {
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);

  // Main Product fields
  const [nameHindi, setNameHindi] = useState('');
  const [nameEnglish, setNameEnglish] = useState('');
  const [slug, setSlug] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [subcategoryId, setSubcategoryId] = useState<number | ''>('');
  const [tag, setTag] = useState('');
  const [rating, setRating] = useState<number>(4.9);
  const [reviewCount, setReviewCount] = useState<number>(150);
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [howToUse, setHowToUse] = useState('');
  const [fssaiNumber, setFssaiNumber] = useState('10020051003421');
  const [shelfLife, setShelfLife] = useState('12 महीने');
  const [isFeatured, setIsFeatured] = useState<number>(1);
  const [isActive, setIsActive] = useState<number>(1);

  // Features list
  const [features, setFeatures] = useState<string[]>([
    '100% प्राकृतिक और बिना मिलावट',
    'कोल्ड-प्रेस्ड ग्राइंडिंग से प्राकृतिक तेल सुरक्षित',
    'FSSAI प्रमाणित और लैब टेस्टेड',
  ]);
  const [newFeatureText, setNewFeatureText] = useState('');

  // Variants (Grams and Prices)
  const [variants, setVariants] = useState<
    Array<{ weight: string; price: number; mrp: number; in_stock: number }>
  >([
    { weight: '100g', price: 48, mrp: 60, in_stock: 1 },
    { weight: '200g', price: 92, mrp: 115, in_stock: 1 },
    { weight: '500g', price: 220, mrp: 270, in_stock: 1 },
    { weight: '1kg', price: 420, mrp: 520, in_stock: 1 },
  ]);

  // Images list
  const [images, setImages] = useState<string[]>(['/packets/red-chilli-powder.png']);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Load Categories on mount
  useEffect(() => {
    const init = async () => {
      const cRes = await apiGetCategories(true);
      if (cRes.success && cRes.data) {
        setCategories(cRes.data);
      }
    };
    init();
  }, []);

  // Load Subcategories when Category changes
  useEffect(() => {
    const fetchSub = async () => {
      if (categoryId) {
        const sRes = await apiGetSubcategories(Number(categoryId), true);
        if (sRes.success && sRes.data) {
          setSubcategories(sRes.data);
        } else {
          setSubcategories([]);
        }
      } else {
        setSubcategories([]);
      }
    };
    fetchSub();
  }, [categoryId]);

  // Populate if editing
  useEffect(() => {
    if (initialProduct) {
      setNameHindi(initialProduct.name_hindi || initialProduct.nameHindi || '');
      setNameEnglish(initialProduct.name_english || initialProduct.nameEnglish || '');
      setSlug(initialProduct.slug || '');
      setCategoryId(initialProduct.category_id || 1);
      setSubcategoryId(initialProduct.subcategory_id || '');
      setTag(initialProduct.tag || '');
      setRating(Number(initialProduct.rating) || 4.9);
      setReviewCount(Number(initialProduct.review_count || initialProduct.reviewCount) || 0);
      setShortDesc(initialProduct.short_desc || initialProduct.shortDesc || '');
      setFullDesc(initialProduct.full_desc || initialProduct.fullDesc || '');
      setIngredients(initialProduct.ingredients || '');
      setHowToUse(initialProduct.how_to_use || initialProduct.howToUse || '');
      setFssaiNumber(initialProduct.fssai_number || initialProduct.fssaiNumber || '10020051003421');
      setShelfLife(initialProduct.shelf_life || initialProduct.shelfLife || '12 महीने');
      setIsFeatured(initialProduct.is_featured ?? 1);
      setIsActive(initialProduct.is_active ?? 1);

      if (initialProduct.features && Array.isArray(initialProduct.features)) {
        setFeatures(initialProduct.features);
      }
      if (initialProduct.variants && Array.isArray(initialProduct.variants)) {
        setVariants(initialProduct.variants);
      }
      if (initialProduct.images && Array.isArray(initialProduct.images)) {
        setImages(initialProduct.images.map((im: any) => (typeof im === 'string' ? im : im.image_url)));
      } else if (initialProduct.image) {
        setImages([initialProduct.image]);
      }
    }
  }, [initialProduct]);

  // Handle Feature Add/Remove
  const addFeature = () => {
    if (!newFeatureText.trim()) return;
    setFeatures([...features, newFeatureText.trim()]);
    setNewFeatureText('');
  };

  const removeFeature = (idx: number) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  // Handle Variant Add/Change/Remove
  const addVariantRow = () => {
    setVariants([...variants, { weight: '50g', price: 50, mrp: 65, in_stock: 1 }]);
  };

  const updateVariant = (idx: number, field: string, val: any) => {
    const updated = [...variants];
    (updated[idx] as any)[field] = val;
    setVariants(updated);
  };

  const removeVariant = (idx: number) => {
    if (variants.length <= 1) {
      alert('कम से कम एक वजन और कीमत विकल्प (Variant) होना आवश्यक है।');
      return;
    }
    setVariants(variants.filter((_, i) => i !== idx));
  };

  // Handle Image Upload & Add
  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await apiUploadImage(file);
    if (res.success && res.data?.url) {
      setImages([...images, res.data.url]);
    } else {
      alert(res.message || 'इमेज अपलोड में विफल।');
    }
    setUploading(false);
  };

  const addImageUrlManual = () => {
    if (!newImageUrl.trim()) return;
    setImages([...images, newImageUrl.trim()]);
    setNewImageUrl('');
  };

  const removeImage = (idx: number) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);

    const payload = {
      name_hindi: nameHindi,
      name_english: nameEnglish,
      slug,
      category_id: categoryId ? Number(categoryId) : null,
      subcategory_id: subcategoryId ? Number(subcategoryId) : null,
      tag,
      rating,
      review_count: reviewCount,
      short_desc: shortDesc,
      full_desc: fullDesc,
      features,
      ingredients,
      how_to_use: howToUse,
      fssai_number: fssaiNumber,
      shelf_life: shelfLife,
      is_featured: isFeatured,
      is_active: isActive,
      variants,
      images,
    };

    try {
      if (initialProduct?.id) {
        const res = await apiUpdateProduct({ ...payload, id: initialProduct.id });
        if (res.success) {
          onSaved();
          onClose();
        } else {
          setFeedback(res.message);
        }
      } else {
        const res = await apiCreateProduct(payload);
        if (res.success) {
          onSaved();
          onClose();
        } else {
          setFeedback(res.message);
        }
      }
    } catch {
      setFeedback('उत्पाद सहेजने में त्रुटि हुई।');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-card large">
        <div className="admin-modal-header">
          <h3 className="admin-modal-title">
            {initialProduct ? 'उत्पाद विवरण संपादित करें (Edit Product)' : 'नया उत्पाद जोड़ें (Add Product)'}
          </h3>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            {feedback && <div className="login-alert">{feedback}</div>}

            <div className="form-grid">
              {/* Names */}
              <div className="form-group">
                <label className="form-label">उत्पाद का नाम (हिंदी में): *</label>
                <input
                  type="text"
                  className="form-input"
                  value={nameHindi}
                  onChange={(e) => setNameHindi(e.target.value)}
                  placeholder="उदा. मार्टिन तीखी लाल मिर्च पाउडर"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Product Name (in English): *</label>
                <input
                  type="text"
                  className="form-input"
                  value={nameEnglish}
                  onChange={(e) => {
                    setNameEnglish(e.target.value);
                    if (!initialProduct) {
                      setSlug(
                        e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')
                          .replace(/(^-|-$)/g, '')
                      );
                    }
                  }}
                  placeholder="e.g. Martin Royal Red Chilli Powder"
                  required
                />
              </div>

              {/* Slug & Tag */}
              <div className="form-group">
                <label className="form-label">स्लग (URL Slug):</label>
                <input
                  type="text"
                  className="form-input"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="lal-mirch-powder"
                />
              </div>

              <div className="form-group">
                <label className="form-label">विशेष टैग (Badge Tag, optional):</label>
                <input
                  type="text"
                  className="form-input"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="उदा. बेस्टसेलर / 100% शुद्ध / पारंपरिक"
                />
              </div>

              {/* Category & Subcategory */}
              <div className="form-group">
                <label className="form-label">मुख्य कैटेगरी (Category): *</label>
                <select
                  className="admin-select"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value ? Number(e.target.value) : '')}
                  required
                >
                  <option value="">-- कैटेगरी चुनें --</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name_hindi} ({c.name_english})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">सब-कैटेगरी (Subcategory, optional):</label>
                <select
                  className="admin-select"
                  value={subcategoryId}
                  onChange={(e) => setSubcategoryId(e.target.value ? Number(e.target.value) : '')}
                >
                  <option value="">-- सब-कैटेगरी चुनें (वैकल्पिक) --</option>
                  {subcategories.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name_hindi} ({s.name_english})
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating & Reviews */}
              <div className="form-group">
                <label className="form-label">रेटिंग स्टार्स (Rating Stars):</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  className="form-input"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">रिव्यू संख्या (Review Count):</label>
                <input
                  type="number"
                  className="form-input"
                  value={reviewCount}
                  onChange={(e) => setReviewCount(Number(e.target.value))}
                />
              </div>

              {/* Short & Full Description */}
              <div className="form-group full">
                <label className="form-label">संक्षिप्त विवरण (Short Description for cards):</label>
                <input
                  type="text"
                  className="form-input"
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  placeholder="1-2 पंक्तियों में मुख्य आकर्षण..."
                />
              </div>

              <div className="form-group full">
                <label className="form-label">विस्तृत उत्पाद विवरण (Full Detailed Description):</label>
                <textarea
                  className="form-textarea"
                  style={{ minHeight: '90px' }}
                  value={fullDesc}
                  onChange={(e) => setFullDesc(e.target.value)}
                  placeholder="उत्पाद के स्वाद, सुगंध, इतिहास और शुद्धता की पूरी कहानी..."
                ></textarea>
              </div>

              {/* Variants Section (Grams & Prices) */}
              <div className="form-group full" style={{ marginTop: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label className="form-label" style={{ fontSize: '0.92rem', color: '#630D0D', fontWeight: 700 }}>
                    वजन और कीमतें (Grams, Prices & MRP Options): *
                  </label>
                  <button type="button" className="btn-secondary" style={{ fontSize: '0.78rem' }} onClick={addVariantRow}>
                    + नया वजन/कीमत जोड़ें
                  </button>
                </div>

                <div style={{ background: '#F1F5F9', padding: '12px', borderRadius: '8px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr auto', gap: '10px', fontSize: '0.75rem', fontWeight: 700, color: '#64748B', marginBottom: '6px' }}>
                    <span>वजन (उदा. 100g)</span>
                    <span>विक्रय मूल्य (Price ₹)</span>
                    <span>अधिकतम खुदरा (MRP ₹)</span>
                    <span>स्टॉक स्थिति</span>
                    <span></span>
                  </div>

                  {variants.map((v, i) => (
                    <div key={i} className="variant-manage-row">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="100g"
                        value={v.weight}
                        onChange={(e) => updateVariant(i, 'weight', e.target.value)}
                        required
                      />
                      <input
                        type="number"
                        className="form-input"
                        placeholder="Price"
                        value={v.price}
                        onChange={(e) => updateVariant(i, 'price', Number(e.target.value))}
                        required
                      />
                      <input
                        type="number"
                        className="form-input"
                        placeholder="MRP"
                        value={v.mrp}
                        onChange={(e) => updateVariant(i, 'mrp', Number(e.target.value))}
                        required
                      />
                      <select
                        className="admin-select"
                        value={v.in_stock}
                        onChange={(e) => updateVariant(i, 'in_stock', Number(e.target.value))}
                      >
                        <option value={1}>उपलब्ध (In Stock)</option>
                        <option value={0}>समाप्त (Out of Stock)</option>
                      </select>
                      <button
                        type="button"
                        className="btn-action-delete"
                        onClick={() => removeVariant(i)}
                        title="हटाएं"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Images (Multiple Images) */}
              <div className="form-group full" style={{ marginTop: '10px' }}>
                <label className="form-label" style={{ fontSize: '0.92rem', color: '#630D0D', fontWeight: 700 }}>
                  उत्पाद की तस्वीरें (Product Images - 2-3 Photos):
                </label>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="इमेज यूआरएल डालें (उदा. /categories/lalmirch.png)"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <button type="button" className="btn-secondary" onClick={addImageUrlManual}>
                    + URL जोड़ें
                  </button>
                  <label className="btn-admin-primary" style={{ cursor: 'pointer' }}>
                    {uploading ? 'अपलोडिंग...' : '📁 कंप्यूटर से फोटो अपलोड'}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleUploadImage}
                      disabled={uploading}
                    />
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {images.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      style={{
                        position: 'relative',
                        width: '80px',
                        height: '80px',
                        borderRadius: '8px',
                        border: '1.5px solid #CBD5E1',
                        padding: '4px',
                        background: '#FFF',
                      }}
                    >
                      <img
                        src={imgUrl}
                        alt="Product"
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                      {idx === 0 && (
                        <span style={{ position: 'absolute', bottom: '2px', left: '2px', fontSize: '9px', background: '#630D0D', color: '#FFF', padding: '1px 4px', borderRadius: '3px' }}>
                          मुख्य फोटो
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        style={{
                          position: 'absolute',
                          top: '-6px',
                          right: '-6px',
                          background: '#EF4444',
                          color: '#FFF',
                          border: 'none',
                          borderRadius: '50%',
                          width: '18px',
                          height: '18px',
                          fontSize: '10px',
                          cursor: 'pointer',
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bullet Features */}
              <div className="form-group full">
                <label className="form-label">मुख्य विशेषताएं (Key Highlights / Bullets):</label>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="नई विशेषता लिखें (उदा. 100% प्राकृतिक और बिना मिलावट)..."
                    value={newFeatureText}
                    onChange={(e) => setNewFeatureText(e.target.value)}
                    style={{ flex: 1 }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                  />
                  <button type="button" className="btn-secondary" onClick={addFeature}>
                    + जोड़ें
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {features.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: '#F8FAFC',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '0.85rem',
                      }}
                    >
                      <span>✓ {f}</span>
                      <button
                        type="button"
                        onClick={() => removeFeature(i)}
                        style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ingredients & How to Use */}
              <div className="form-group">
                <label className="form-label">सामग्री (Ingredients):</label>
                <input
                  type="text"
                  className="form-input"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  placeholder="उदा. 100% शुद्ध साबुत लाल मिर्च"
                />
              </div>

              <div className="form-group">
                <label className="form-label">उपयोग विधि (How to Use):</label>
                <input
                  type="text"
                  className="form-input"
                  value={howToUse}
                  onChange={(e) => setHowToUse(e.target.value)}
                  placeholder="उदा. दाल, सब्ज़ी या करी में स्वादानुसार ½ से 1 छोटा चम्मच डालें।"
                />
              </div>

              {/* FSSAI & Shelf Life */}
              <div className="form-group">
                <label className="form-label">FSSAI नंबर:</label>
                <input
                  type="text"
                  className="form-input"
                  value={fssaiNumber}
                  onChange={(e) => setFssaiNumber(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">शेल्फ लाइफ (Shelf Life):</label>
                <input
                  type="text"
                  className="form-input"
                  value={shelfLife}
                  onChange={(e) => setShelfLife(e.target.value)}
                />
              </div>

              {/* Status Toggles */}
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isFeatured === 1}
                    onChange={(e) => setIsFeatured(e.target.checked ? 1 : 0)}
                  />
                  <span className="form-label" style={{ margin: 0 }}>होमपेज पर फीचर करें (Featured on Home)</span>
                </label>
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isActive === 1}
                    onChange={(e) => setIsActive(e.target.checked ? 1 : 0)}
                  />
                  <span className="form-label" style={{ margin: 0 }}>सक्रिय रखें (Active for Sale)</span>
                </label>
              </div>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={saving}>
              रद्द करें
            </button>
            <button type="submit" className="btn-admin-primary" disabled={saving}>
              {saving ? 'सहेजा जा रहा है...' : initialProduct ? 'अपडेट करें (Save Changes)' : 'उत्पाद जोड़ें (Publish Product)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
