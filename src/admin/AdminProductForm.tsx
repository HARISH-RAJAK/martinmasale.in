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
  const isEditing = !!initialProduct;

  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);

  // Core Info
  const [nameHindi, setNameHindi] = useState(initialProduct?.name_hindi || '');
  const [nameEnglish, setNameEnglish] = useState(initialProduct?.name_english || '');
  const [slug, setSlug] = useState(initialProduct?.slug || '');
  const [categoryId, setCategoryId] = useState<number | string>(initialProduct?.category_id || 1);
  const [subcategoryId, setSubcategoryId] = useState<number | string>(
    initialProduct?.subcategory_id || ''
  );
  const [tag, setTag] = useState(initialProduct?.tag || 'Bestseller');
  const [rating, setRating] = useState(initialProduct?.rating || 4.9);
  const [reviewCount, setReviewCount] = useState(initialProduct?.review_count || 120);
  const [isFeatured, setIsFeatured] = useState(initialProduct?.is_featured ?? 1);
  const [isActive, setIsActive] = useState(initialProduct?.is_active ?? 1);

  // Descriptions & Specifications
  const [shortDesc, setShortDesc] = useState(initialProduct?.short_desc || '');
  const [fullDesc, setFullDesc] = useState(initialProduct?.full_desc || '');
  const [ingredients, setIngredients] = useState(initialProduct?.ingredients || '100% Pure Organic Spices');
  const [howToUse, setHowToUse] = useState(initialProduct?.how_to_use || '');
  const [fssaiNumber, setFssaiNumber] = useState(
    initialProduct?.fssai_number || '12224018000123'
  );
  const [shelfLife, setShelfLife] = useState(initialProduct?.shelf_life || '12 Months');

  // Features Array
  const [features, setFeatures] = useState<string[]>(() => {
    if (Array.isArray(initialProduct?.features) && initialProduct.features.length > 0) {
      return initialProduct.features;
    }
    return ['100% Pure & Natural', 'Zero Artificial Colour or Fillers', 'Hygienically Slow-Ground'];
  });
  const [newFeature, setNewFeature] = useState('');

  // Variants (Weights & Prices)
  const [variants, setVariants] = useState<any[]>(() => {
    if (Array.isArray(initialProduct?.variants) && initialProduct.variants.length > 0) {
      return initialProduct.variants.map((v: any) => ({
        weight: v.weight || '100g',
        price: Number(v.price) || 0,
        mrp: Number(v.mrp) || 0,
        inStock: v.inStock !== undefined ? v.inStock : v.in_stock !== 0,
      }));
    }
    return [
      { weight: '100g', price: 65, mrp: 80, inStock: true },
      { weight: '200g', price: 120, mrp: 150, inStock: true },
    ];
  });

  // Images Gallery
  const [images, setImages] = useState<string[]>(() => {
    if (Array.isArray(initialProduct?.images) && initialProduct.images.length > 0) {
      return initialProduct.images.map((i: any) => (typeof i === 'string' ? i : i.image_url));
    }
    if (initialProduct?.image) {
      return [initialProduct.image];
    }
    return ['/packets/red-chilli-powder.png'];
  });
  const [manualImageUrl, setManualImageUrl] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    apiGetCategories(true).then((res) => {
      if (res.success && res.data) {
        setCategories(res.data);
      } else {
        setCategories([
          { id: 1, name_english: 'Organic Spices', name_hindi: 'ऑर्गेनिक मसाले' },
          { id: 2, name_english: 'Specialty Powders', name_hindi: 'स्पेशल पाउडर' },
        ]);
      }
    });
  }, []);

  useEffect(() => {
    if (categoryId) {
      apiGetSubcategories(Number(categoryId), true).then((res) => {
        if (res.success && res.data) {
          setSubcategories(res.data);
        } else {
          setSubcategories([]);
        }
      });
    } else {
      setSubcategories([]);
    }
  }, [categoryId]);

  const handleEnglishNameChange = (val: string) => {
    setNameEnglish(val);
    if (!isEditing) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      );
    }
  };

  const addFeature = () => {
    if (!newFeature.trim()) return;
    setFeatures([...features, newFeature.trim()]);
    setNewFeature('');
  };

  const removeFeature = (idx: number) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  const addVariant = () => {
    setVariants([...variants, { weight: '500g', price: 250, mrp: 300, inStock: true }]);
  };

  const updateVariant = (idx: number, field: string, value: any) => {
    const next = [...variants];
    next[idx] = { ...next[idx], [field]: value };
    setVariants(next);
  };

  const removeVariant = (idx: number) => {
    if (variants.length <= 1) {
      alert('At least one pack size / price variant is required.');
      return;
    }
    setVariants(variants.filter((_, i) => i !== idx));
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImage(true);
    const uploaded: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const res = await apiUploadImage(files[i]);
      if (res.success && res.data?.url) {
        uploaded.push(res.data.url);
      } else {
        setErrorMsg(res.message || `Failed to upload "${files[i].name}"`);
      }
    }
    if (uploaded.length > 0) {
      setImages((prev) => [...prev, ...uploaded]);
    }
    setUploadingImage(false);
    e.target.value = '';
  };

  const addManualImage = () => {
    if (!manualImageUrl.trim()) return;
    setImages([...images, manualImageUrl.trim()]);
    setManualImageUrl('');
  };

  const removeImage = (idx: number) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  const moveImagePrimary = (idx: number) => {
    if (idx === 0) return;
    const copy = [...images];
    const [picked] = copy.splice(idx, 1);
    copy.unshift(picked);
    setImages(copy);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!nameEnglish.trim() && !nameHindi.trim()) {
      setErrorMsg('Please enter at least the English Product Name.');
      return;
    }

    const finalEnglish = nameEnglish.trim() || nameHindi.trim();
    const finalHindi = nameHindi.trim() || finalEnglish;
    const finalSlug =
      slug.trim() ||
      finalEnglish
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    if (variants.length === 0) {
      setErrorMsg('Please add at least one pack weight & price variant.');
      return;
    }

    setSaving(true);

    const payload = {
      name_hindi: finalHindi,
      name_english: finalEnglish,
      slug: finalSlug,
      category_id: Number(categoryId) || 1,
      subcategory_id: subcategoryId ? Number(subcategoryId) : null,
      tag: tag.trim(),
      rating: Number(rating) || 4.9,
      review_count: Number(reviewCount) || 0,
      short_desc: shortDesc.trim(),
      full_desc: fullDesc.trim(),
      features,
      ingredients: ingredients.trim(),
      how_to_use: howToUse.trim(),
      fssai_number: fssaiNumber.trim(),
      shelf_life: shelfLife.trim(),
      is_featured: Number(isFeatured),
      is_active: Number(isActive),
      variants: variants.map((v) => ({
        weight: v.weight,
        price: Number(v.price),
        mrp: Number(v.mrp),
        inStock: !!v.inStock,
      })),
      images: images.length > 0 ? images : ['/packets/red-chilli-powder.png'],
    };

    let res;
    if (isEditing && initialProduct?.id) {
      res = await apiUpdateProduct({ ...payload, id: initialProduct.id });
    } else {
      res = await apiCreateProduct(payload);
    }

    setSaving(false);

    if (res.success) {
      onSaved();
    } else {
      setErrorMsg(res.message || 'Failed to save product. Ensure PHP backend & MySQL database are live.');
    }
  };

  return (
    <div className="admin-modal-overlay" onClick={onClose}>
      <div
        className="admin-modal-card large"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '920px' }}
      >
        <div className="admin-modal-header">
          <h3 className="admin-modal-title">
            {isEditing
              ? `Edit Spice Packet: ${initialProduct.name_english || initialProduct.name_hindi}`
              : 'Add New Spice Packet'}
          </h3>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
            {errorMsg && (
              <div className="login-alert" style={{ marginBottom: '16px', textAlign: 'left' }}>
                <i className="fa-solid fa-circle-exclamation"></i> {errorMsg}
              </div>
            )}

            {/* Section 1: Basic Info */}
            <h4
              style={{
                fontSize: '0.95rem',
                color: '#007B43',
                borderBottom: '1px solid #E2E8F0',
                paddingBottom: '6px',
                marginBottom: '14px',
              }}
            >
              1. Basic Product Information
            </h4>

            <div className="form-grid" style={{ marginBottom: '18px' }}>
              <div className="form-group">
                <label className="form-label">English Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Martin Organic Red Chilli Powder"
                  value={nameEnglish}
                  onChange={(e) => handleEnglishNameChange(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Hindi Name (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. मार्टिन ऑर्गेनिक लाल मिर्च पाउडर"
                  value={nameHindi}
                  onChange={(e) => setNameHindi(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">URL Slug (Unique ID)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="red-chilli-powder"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Badge / Tag</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Bestseller, Pure, Chef Choice"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-input"
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(e.target.value);
                    setSubcategoryId('');
                  }}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name_english || c.name_hindi}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Subcategory (Optional)</label>
                <select
                  className="form-input"
                  value={subcategoryId}
                  onChange={(e) => setSubcategoryId(e.target.value)}
                >
                  <option value="">— None —</option>
                  {subcategories.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name_english || s.name_hindi}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Rating (1.0 - 5.0)</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  className="form-input"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Review Count</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={reviewCount}
                  onChange={(e) => setReviewCount(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Visibility Status</label>
                <select
                  className="form-input"
                  value={isActive}
                  onChange={(e) => setIsActive(Number(e.target.value))}
                >
                  <option value={1}>Live (Visible on Storefront)</option>
                  <option value={0}>Hidden (Draft)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Featured on Home Grid</label>
                <select
                  className="form-input"
                  value={isFeatured}
                  onChange={(e) => setIsFeatured(Number(e.target.value))}
                >
                  <option value={1}>Yes — Show in Featured Catalog</option>
                  <option value={0}>No — Standard Catalog Only</option>
                </select>
              </div>
            </div>

            {/* Section 2: Product Images */}
            <h4
              style={{
                fontSize: '0.95rem',
                color: '#007B43',
                borderBottom: '1px solid #E2E8F0',
                paddingBottom: '6px',
                marginBottom: '14px',
              }}
            >
              2. Packet Images Gallery
            </h4>

            <div
              style={{
                background: '#F8FAFC',
                padding: '14px',
                borderRadius: '8px',
                border: '1px solid #E2E8F0',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                {images.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'relative',
                      width: '100px',
                      background: '#FFF',
                      border: idx === 0 ? '2px solid #007B43' : '1px solid #CBD5E1',
                      borderRadius: '8px',
                      padding: '6px',
                      textAlign: 'center',
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Packet preview ${idx + 1}`}
                      style={{ width: '100%', height: '78px', objectFit: 'contain' }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/packets/red-chilli-powder.png';
                      }}
                    />
                    {idx === 0 ? (
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          color: '#007B43',
                          display: 'block',
                          marginTop: '4px',
                        }}
                      >
                        Primary Photo
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => moveImagePrimary(idx)}
                        style={{
                          marginTop: '4px',
                          fontSize: '0.65rem',
                          background: '#ECFDF5',
                          color: '#007B43',
                          border: '1px solid #A7F3D0',
                          borderRadius: '4px',
                          padding: '2px 5px',
                          cursor: 'pointer',
                        }}
                      >
                        Set Primary
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      title="Remove Image"
                      style={{
                        position: 'absolute',
                        top: '-7px',
                        right: '-7px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        border: 'none',
                        background: '#DC2626',
                        color: '#FFF',
                        fontSize: '0.7rem',
                        cursor: 'pointer',
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <label
                  style={{
                    background: '#007B43',
                    color: '#FFF',
                    padding: '8px 14px',
                    borderRadius: '6px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <i
                    className={
                      uploadingImage
                        ? 'fa-solid fa-spinner fa-spin'
                        : 'fa-solid fa-cloud-arrow-up'
                    }
                  ></i>{' '}
                  {uploadingImage ? 'Uploading...' : 'Upload Packet Photo(s)'}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageFileUpload}
                    style={{ display: 'none' }}
                    disabled={uploadingImage}
                  />
                </label>

                <input
                  type="text"
                  className="form-input"
                  style={{ flex: 1, minWidth: '200px' }}
                  placeholder="/packets/red-chilli-powder.png or full image URL"
                  value={manualImageUrl}
                  onChange={(e) => setManualImageUrl(e.target.value)}
                />
                <button type="button" className="btn-secondary" onClick={addManualImage}>
                  Add Image URL
                </button>
              </div>
            </div>

            {/* Section 3: Variants (Weights & Prices) */}
            <h4
              style={{
                fontSize: '0.95rem',
                color: '#007B43',
                borderBottom: '1px solid #E2E8F0',
                paddingBottom: '6px',
                marginBottom: '14px',
              }}
            >
              3. Pack Weights, Selling Price & MRP
            </h4>

            <div style={{ marginBottom: '18px' }}>
              {variants.map((v, idx) => (
                <div key={idx} className="variant-manage-row">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Weight (e.g. 100g, 200g)"
                    value={v.weight}
                    onChange={(e) => updateVariant(idx, 'weight', e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Price (₹)"
                    value={v.price}
                    onChange={(e) => updateVariant(idx, 'price', e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    className="form-input"
                    placeholder="MRP (₹)"
                    value={v.mrp}
                    onChange={(e) => updateVariant(idx, 'mrp', e.target.value)}
                    required
                  />
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#334155',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={!!v.inStock}
                      onChange={(e) => updateVariant(idx, 'inStock', e.target.checked)}
                    />
                    In Stock
                  </label>
                  <button
                    type="button"
                    className="btn-action-delete"
                    onClick={() => removeVariant(idx)}
                    title="Remove Pack Size"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              ))}
              <button type="button" className="btn-secondary" onClick={addVariant}>
                <i className="fa-solid fa-plus"></i> Add Pack Size
              </button>
            </div>

            {/* Section 4: Descriptions & Details */}
            <h4
              style={{
                fontSize: '0.95rem',
                color: '#007B43',
                borderBottom: '1px solid #E2E8F0',
                paddingBottom: '6px',
                marginBottom: '14px',
              }}
            >
              4. Descriptions, Key Features & Compliance
            </h4>

            <div className="form-grid">
              <div className="form-group full">
                <label className="form-label">Short Description</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="One-line highlight shown on cards and quick preview..."
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                />
              </div>

              <div className="form-group full">
                <label className="form-label">Full Product Description</label>
                <textarea
                  className="form-textarea"
                  placeholder="Detailed story, aroma, origin, and purity description..."
                  value={fullDesc}
                  onChange={(e) => setFullDesc(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ingredients</label>
                <input
                  type="text"
                  className="form-input"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">How to Use</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Add 1-2 tsp during tadka or curry preparation"
                  value={howToUse}
                  onChange={(e) => setHowToUse(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">FSSAI License Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={fssaiNumber}
                  onChange={(e) => setFssaiNumber(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Shelf Life</label>
                <input
                  type="text"
                  className="form-input"
                  value={shelfLife}
                  onChange={(e) => setShelfLife(e.target.value)}
                />
              </div>

              <div className="form-group full">
                <label className="form-label">Key Highlights / Features</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  {features.map((feat, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: '#ECFDF5',
                        color: '#065F46',
                        padding: '4px 10px',
                        borderRadius: '14px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {feat}
                      <button
                        type="button"
                        onClick={() => removeFeature(idx)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#DC2626',
                          cursor: 'pointer',
                          fontWeight: 800,
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    className="form-input"
                    style={{ flex: 1 }}
                    placeholder="Add a feature bullet (e.g. Zero Added Colour)..."
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                  />
                  <button type="button" className="btn-secondary" onClick={addFeature}>
                    Add Feature
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-admin-primary" disabled={saving}>
              {saving ? 'Saving Product...' : isEditing ? 'Update Spice Packet' : 'Create Spice Packet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
