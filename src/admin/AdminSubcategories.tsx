import React, { useState, useEffect } from 'react';
import {
  apiGetCategories,
  apiGetSubcategories,
  apiCreateSubcategory,
  apiUpdateSubcategory,
  apiDeleteSubcategory,
} from '../services/api';

export const AdminSubcategories: React.FC = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [selectedCatFilter, setSelectedCatFilter] = useState<number | 0>(0);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<any | null>(null);

  // Form fields
  const [categoryId, setCategoryId] = useState<number>(0);
  const [nameHindi, setNameHindi] = useState('');
  const [nameEnglish, setNameEnglish] = useState('');
  const [slug, setSlug] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [isActive, setIsActive] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const catRes = await apiGetCategories(true);
    if (catRes.success && catRes.data) {
      setCategories(catRes.data);
    } else {
      setCategories([
        { id: 1, name_hindi: 'पिसे मसाले', name_english: 'Ground Spices' },
        { id: 2, name_hindi: 'मिश्रित व शाही मसाले', name_english: 'Blended Spices' },
        { id: 3, name_hindi: 'खड़े व साबुत मसाले', name_english: 'Whole Spices' },
      ]);
    }

    const subRes = await apiGetSubcategories(selectedCatFilter || undefined, true);
    if (subRes.success && subRes.data) {
      setSubcategories(subRes.data);
    } else {
      setSubcategories([
        { id: 1, category_id: 1, category_name_hindi: 'पिसे मसाले', name_hindi: 'दैनिक पिसे मसाले', name_english: 'Daily Ground Spices', slug: 'daily-ground-spices', sort_order: 1, is_active: 1, product_count: 2 },
        { id: 2, category_id: 1, category_name_hindi: 'पिसे मसाले', name_hindi: 'प्रीमियम हल्दी व मिर्च', name_english: 'Premium Chilli & Turmeric', slug: 'premium-chilli-turmeric', sort_order: 2, is_active: 1, product_count: 2 },
        { id: 3, category_id: 2, category_name_hindi: 'मिश्रित व शाही मसाले', name_hindi: 'शाही सब्जी मसाले', name_english: 'Shahi Sabji Masale', slug: 'shahi-sabji-masale', sort_order: 1, is_active: 1, product_count: 2 },
        { id: 4, category_id: 2, category_name_hindi: 'मिश्रित व शाही मसाले', name_hindi: 'स्पेशल करी व नॉन-वेज मसाले', name_english: 'Special Curry & Meat Masale', slug: 'special-curry-meat-masale', sort_order: 2, is_active: 1, product_count: 1 },
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [selectedCatFilter]);

  const openAddModal = () => {
    setEditingSub(null);
    setCategoryId(selectedCatFilter || (categories[0]?.id ?? 1));
    setNameHindi('');
    setNameEnglish('');
    setSlug('');
    setSortOrder(subcategories.length + 1);
    setIsActive(1);
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = (sub: any) => {
    setEditingSub(sub);
    setCategoryId(sub.category_id);
    setNameHindi(sub.name_hindi);
    setNameEnglish(sub.name_english);
    setSlug(sub.slug);
    setSortOrder(sub.sort_order || 0);
    setIsActive(sub.is_active);
    setFeedback(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      category_id: categoryId,
      name_hindi: nameHindi,
      name_english: nameEnglish,
      slug,
      sort_order: sortOrder,
      is_active: isActive,
    };

    if (editingSub) {
      const res = await apiUpdateSubcategory({ ...payload, id: editingSub.id });
      if (res.success) {
        setModalOpen(false);
        loadData();
      } else {
        setFeedback(res.message);
      }
    } else {
      const res = await apiCreateSubcategory(payload);
      if (res.success) {
        setModalOpen(false);
        loadData();
      } else {
        setFeedback(res.message);
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('क्या आप वाकई इस सब-कैटेगरी को हटाना चाहते हैं?')) return;
    const res = await apiDeleteSubcategory(id);
    if (res.success) {
      loadData();
    } else {
      alert(res.message);
    }
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.25rem', color: '#0F172A' }}>
            सब-कैटेगरी प्रबंधन (Subcategories)
          </h2>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748B' }}>
            मुख्य श्रेणियों के अंतर्गत सब-कैटेगरी व्यवस्थित करें
          </p>
        </div>

        <div className="admin-filters-row">
          <select
            className="admin-select"
            value={selectedCatFilter}
            onChange={(e) => setSelectedCatFilter(Number(e.target.value))}
          >
            <option value={0}>सभी मुख्य श्रेणियां (All Categories)</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name_hindi} ({c.name_english})
              </option>
            ))}
          </select>

          <button type="button" className="btn-admin-primary" onClick={openAddModal}>
            <i className="fa-solid fa-plus"></i> नई सब-कैटेगरी जोड़ें
          </button>
        </div>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>मुख्य कैटेगरी</th>
              <th>सब-कैटेगरी (हिंदी)</th>
              <th>सब-कैटेगरी (अंग्रेज़ी)</th>
              <th>स्लग</th>
              <th>उत्पाद संख्या</th>
              <th>क्रम</th>
              <th>स्थिति</th>
              <th style={{ textAlign: 'right' }}>कार्रवाई</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '30px' }}>
                  लोड हो रहा है...
                </td>
              </tr>
            ) : subcategories.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '30px' }}>
                  इस कैटेगरी में कोई सब-कैटेगरी नहीं मिली।
                </td>
              </tr>
            ) : (
              subcategories.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <span style={{ fontWeight: 600, color: '#630D0D' }}>
                      {sub.category_name_hindi || '—'}
                    </span>
                  </td>
                  <td>
                    <strong>{sub.name_hindi}</strong>
                  </td>
                  <td>{sub.name_english}</td>
                  <td>
                    <code>{sub.slug}</code>
                  </td>
                  <td>{sub.product_count || 0}</td>
                  <td>{sub.sort_order}</td>
                  <td>
                    <span className={`status-badge ${sub.is_active ? 'active' : 'inactive'}`}>
                      {sub.is_active ? 'सक्रिय' : 'निष्क्रिय'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn-action-edit"
                        onClick={() => openEditModal(sub)}
                        title="एडिट करें"
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button
                        type="button"
                        className="btn-action-delete"
                        onClick={() => handleDelete(sub.id)}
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

      {/* Modal */}
      {modalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">
                {editingSub ? 'सब-कैटेगरी संपादित करें' : 'नई सब-कैटेगरी जोड़ें'}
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
                  <div className="form-group full">
                    <label className="form-label">मुख्य कैटेगरी चुनें: *</label>
                    <select
                      className="admin-select"
                      value={categoryId}
                      onChange={(e) => setCategoryId(Number(e.target.value))}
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
                    <label className="form-label">हिंदी नाम (Hindi Name): *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={nameHindi}
                      onChange={(e) => setNameHindi(e.target.value)}
                      placeholder="उदा. दैनिक पिसे मसाले"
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
                        if (!editingSub) {
                          setSlug(
                            e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, '-')
                              .replace(/(^-|-$)/g, '')
                          );
                        }
                      }}
                      placeholder="e.g. Daily Ground Spices"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">स्लग (Slug):</label>
                    <input
                      type="text"
                      className="form-input"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="daily-ground-spices"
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
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={isActive === 1}
                        onChange={(e) => setIsActive(e.target.checked ? 1 : 0)}
                      />
                      <span className="form-label" style={{ margin: 0 }}>सक्रिय रखें (Active)</span>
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
                  रद्द करें
                </button>
                <button type="submit" className="btn-admin-primary">
                  {editingSub ? 'अपडेट करें' : 'सहेजें (Save Subcategory)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
