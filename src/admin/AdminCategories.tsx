import React, { useState, useEffect } from 'react';
import {
  apiGetCategories,
  apiCreateCategory,
  apiUpdateCategory,
  apiDeleteCategory,
  apiUploadImage,
} from '../services/api';

export const AdminCategories: React.FC = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<any | null>(null);

  // Form states
  const [nameHindi, setNameHindi] = useState('');
  const [nameEnglish, setNameEnglish] = useState('');
  const [slug, setSlug] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [isActive, setIsActive] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const fetchCategories = async () => {
    setLoading(true);
    const res = await apiGetCategories(true, true);
    if (res.success && res.data) {
      setCategories(res.data);
    } else {
      // Local fallback initial categories
      setCategories([
        { id: 1, name_hindi: 'पिसे मसाले', name_english: 'Ground Spices', slug: 'ground-spices', image_url: '/categories/lalmirch.png', sort_order: 1, is_active: 1, product_count: 3, subcategory_count: 2 },
        { id: 2, name_hindi: 'मिश्रित व शाही मसाले', name_english: 'Blended Spices', slug: 'blended-spices', image_url: '/categories/garam.png', sort_order: 2, is_active: 1, product_count: 3, subcategory_count: 2 },
        { id: 3, name_hindi: 'खड़े व साबुत मसाले', name_english: 'Whole Spices', slug: 'whole-spices', image_url: '/categories/dhaniya.png', sort_order: 3, is_active: 1, product_count: 0, subcategory_count: 0 }
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setEditingCat(null);
    setNameHindi('');
    setNameEnglish('');
    setSlug('');
    setImageUrl('/categories/lalmirch.png');
    setDescription('');
    setSortOrder(categories.length + 1);
    setIsActive(1);
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = (cat: any) => {
    setEditingCat(cat);
    setNameHindi(cat.name_hindi);
    setNameEnglish(cat.name_english);
    setSlug(cat.slug);
    setImageUrl(cat.image_url || '');
    setDescription(cat.description || '');
    setSortOrder(cat.sort_order || 0);
    setIsActive(cat.is_active);
    setFeedback(null);
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await apiUploadImage(file);
    if (res.success && res.data?.url) {
      setImageUrl(res.data.url);
    } else {
      alert(res.message || 'इमेज अपलोड विफल रहा।');
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      name_hindi: nameHindi,
      name_english: nameEnglish,
      slug,
      image_url: imageUrl,
      description,
      sort_order: sortOrder,
      is_active: isActive,
    };

    if (editingCat) {
      const res = await apiUpdateCategory({ ...payload, id: editingCat.id });
      if (res.success) {
        setModalOpen(false);
        fetchCategories();
      } else {
        setFeedback(res.message);
      }
    } else {
      const res = await apiCreateCategory(payload);
      if (res.success) {
        setModalOpen(false);
        fetchCategories();
      } else {
        setFeedback(res.message);
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('क्या आप वाकई इस कैटेगरी को हटाना चाहते हैं? इसके अंतर्गत सब-कैटेगरी भी प्रभावित हो सकती हैं।')) {
      return;
    }
    const res = await apiDeleteCategory(id);
    if (res.success) {
      fetchCategories();
    } else {
      alert(res.message);
    }
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.25rem', color: '#0F172A' }}>
            कैटेगरी प्रबंधन (Categories)
          </h2>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748B' }}>
            मार्टिन मसालों की मुख्य श्रेणियां जोड़ें, संपादित करें या हटाएं
          </p>
        </div>
        <button type="button" className="btn-admin-primary" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i> नई कैटेगरी जोड़ें
        </button>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '70px' }}>इमेज</th>
              <th>हिंदी नाम</th>
              <th>अंग्रेज़ी नाम</th>
              <th>स्लग (Slug)</th>
              <th>सब-कैटेगरी</th>
              <th>उत्पाद</th>
              <th>क्रम</th>
              <th>स्थिति</th>
              <th style={{ textAlign: 'right' }}>कार्रवाई</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: '30px' }}>
                  लोड हो रहा है...
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: '30px' }}>
                  कोई कैटेगरी नहीं मिली। नई कैटेगरी जोड़ें।
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id}>
                  <td>
                    <img
                      src={cat.image_url || '/categories/lalmirch.png'}
                      alt={cat.name_hindi}
                      className="thumb-preview-img"
                    />
                  </td>
                  <td>
                    <strong>{cat.name_hindi}</strong>
                  </td>
                  <td>{cat.name_english}</td>
                  <td>
                    <code>{cat.slug}</code>
                  </td>
                  <td>{cat.subcategory_count || 0}</td>
                  <td>{cat.product_count || 0}</td>
                  <td>{cat.sort_order}</td>
                  <td>
                    <span className={`status-badge ${cat.is_active ? 'active' : 'inactive'}`}>
                      {cat.is_active ? 'सक्रिय' : 'निष्क्रिय'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn-action-edit"
                        onClick={() => openEditModal(cat)}
                        title="एडिट करें"
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button
                        type="button"
                        className="btn-action-delete"
                        onClick={() => handleDelete(cat.id)}
                        title="डिलीट करें"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Category Modal */}
      {modalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">
                {editingCat ? 'कैटेगरी संपादित करें' : 'नई कैटेगरी जोड़ें'}
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalOpen(false)}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-modal-body">
                {feedback && <div className="login-alert">{feedback}</div>}

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">हिंदी नाम (Hindi Name): *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={nameHindi}
                      onChange={(e) => setNameHindi(e.target.value)}
                      placeholder="उदा. पिसे मसाले"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">अंग्रेज़ी नाम (English Name): *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={nameEnglish}
                      onChange={(e) => {
                        setNameEnglish(e.target.value);
                        if (!editingCat) {
                          setSlug(
                            e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, '-')
                              .replace(/(^-|-$)/g, '')
                          );
                        }
                      }}
                      placeholder="e.g. Ground Spices"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">स्लग (Slug / URL Identifier):</label>
                    <input
                      type="text"
                      className="form-input"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="ground-spices"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">क्रम (Sort Order):</label>
                    <input
                      type="number"
                      className="form-input"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(Number(e.target.value))}
                    />
                  </div>

                  <div className="form-group full">
                    <label className="form-label">कैटेगरी इमेज (Image URL / Upload):</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input
                        type="text"
                        className="form-input"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="/categories/lalmirch.png"
                        style={{ flex: 1 }}
                      />
                      <label
                        className="btn-secondary"
                        style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}
                      >
                        {uploading ? 'अपलोड...' : '📁 अपलोड'}
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={handleFileUpload}
                          disabled={uploading}
                        />
                      </label>
                    </div>
                    {imageUrl && (
                      <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={imageUrl}
                          alt="Preview"
                          style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#F1F5F9', borderRadius: '4px' }}
                        />
                        <span style={{ fontSize: '0.78rem', color: '#64748B' }}>इमेज प्रीव्यू</span>
                      </div>
                    )}
                  </div>

                  <div className="form-group full">
                    <label className="form-label">विवरण (Description):</label>
                    <textarea
                      className="form-textarea"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="कैटेगरी के बारे में संक्षिप्त जानकारी..."
                    ></textarea>
                  </div>

                  <div className="form-group full">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={isActive === 1}
                        onChange={(e) => setIsActive(e.target.checked ? 1 : 0)}
                      />
                      <span className="form-label" style={{ margin: 0 }}>सक्रिय रखें (Active on Website)</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  रद्द करें (Cancel)
                </button>
                <button type="submit" className="btn-admin-primary">
                  {editingCat ? 'अपडेट करें' : 'सहेजें (Save Category)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
