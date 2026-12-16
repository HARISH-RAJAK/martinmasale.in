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
  const [selectedCatFilter, setSelectedCatFilter] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Modal & Form
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<any | null>(null);
  const [categoryId, setCategoryId] = useState<number>(1);
  const [nameHindi, setNameHindi] = useState('');
  const [nameEnglish, setNameEnglish] = useState('');
  const [slug, setSlug] = useState('');
  const [sortOrder, setSortOrder] = useState(1);
  const [isActive, setIsActive] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const [catRes, subRes] = await Promise.all([
      apiGetCategories(true),
      apiGetSubcategories(
        selectedCatFilter ? Number(selectedCatFilter) : undefined,
        true
      ),
    ]);

    if (catRes.success && catRes.data) {
      setCategories(catRes.data);
    } else {
      setCategories([
        { id: 1, name_english: 'Organic Spices', name_hindi: 'ऑर्गेनिक मसाले' },
        { id: 2, name_english: 'Specialty Powders', name_hindi: 'स्पेशल पाउडर' },
      ]);
    }

    if (subRes.success && subRes.data && subRes.data.length > 0) {
      setSubcategories(subRes.data);
    } else {
      setSubcategories([
        {
          id: 1,
          category_id: 1,
          category_name_english: 'Organic Spices',
          category_name_hindi: 'ऑर्गेनिक मसाले',
          name_english: 'Chilli & Turmeric',
          name_hindi: 'मिर्च एवं हल्दी',
          slug: 'chilli-turmeric',
          sort_order: 1,
          is_active: 1,
        },
        {
          id: 2,
          category_id: 1,
          category_name_english: 'Organic Spices',
          category_name_hindi: 'ऑर्गेनिक मसाले',
          name_english: 'Coriander & Basics',
          name_hindi: 'धनिया व बेसिक्स',
          slug: 'coriander-basics',
          sort_order: 2,
          is_active: 1,
        },
        {
          id: 3,
          category_id: 2,
          category_name_english: 'Specialty Powders',
          category_name_hindi: 'स्पेशल पाउडर',
          name_english: 'Dehydrated Root Spices',
          name_hindi: 'अदरक व लहसुन पाउडर',
          slug: 'dehydrated-roots',
          sort_order: 1,
          is_active: 1,
        },
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [selectedCatFilter]);

  const openAddModal = () => {
    setEditingSub(null);
    setCategoryId(categories[0]?.id || 1);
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
    setNameHindi(sub.name_hindi || '');
    setNameEnglish(sub.name_english || '');
    setSlug(sub.slug || '');
    setSortOrder(sub.sort_order || 0);
    setIsActive(sub.is_active ?? 1);
    setFeedback(null);
    setModalOpen(true);
  };

  const handleEnglishChange = (val: string) => {
    setNameEnglish(val);
    if (!editingSub) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const finalEnglish = nameEnglish.trim() || nameHindi.trim();
    const finalHindi = nameHindi.trim() || finalEnglish;

    const payload = {
      category_id: Number(categoryId),
      name_hindi: finalHindi,
      name_english: finalEnglish,
      slug:
        slug.trim() ||
        finalEnglish
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      sort_order: Number(sortOrder),
      is_active: Number(isActive),
    };

    let res;
    if (editingSub && editingSub.id) {
      res = await apiUpdateSubcategory({ ...payload, id: editingSub.id });
    } else {
      res = await apiCreateSubcategory(payload);
    }

    if (res.success) {
      setModalOpen(false);
      loadData();
    } else {
      setFeedback(res.message || 'Could not save subcategory.');
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure you want to delete subcategory "${name}"?`)) return;
    const res = await apiDeleteSubcategory(id);
    if (res.success) {
      loadData();
    } else {
      alert(res.message || 'Could not delete subcategory.');
    }
  };

  return (
    <div className="admin-subcategories-view">
      <div className="admin-section-header">
        <div className="admin-filters-row">
          <select
            className="admin-select"
            value={selectedCatFilter}
            onChange={(e) => setSelectedCatFilter(e.target.value)}
          >
            <option value="">All Parent Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name_english || c.name_hindi}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-admin-primary" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i>
          Add New Subcategory
        </button>
      </div>

      <div className="admin-table-card">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748B' }}>
            <i className="fa-solid fa-spinner fa-spin fa-2x"></i>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Subcategory Name</th>
                <th>Parent Category</th>
                <th>Slug</th>
                <th>Sort Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {subcategories.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: '#94A3B8' }}>
                    No subcategories found.
                  </td>
                </tr>
              ) : (
                subcategories.map((sub) => (
                  <tr key={sub.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#0F172A' }}>
                        {sub.name_english || sub.name_hindi}
                      </div>
                      {sub.name_hindi && sub.name_english && (
                        <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
                          {sub.name_hindi}
                        </div>
                      )}
                    </td>
                    <td>
                      <span style={{ fontWeight: 600, color: '#007B43', fontSize: '0.84rem' }}>
                        {sub.category_name_english ||
                          sub.category_name_hindi ||
                          `Category #${sub.category_id}`}
                      </span>
                    </td>
                    <td>
                      <code
                        style={{
                          background: '#F1F5F9',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontSize: '0.78rem',
                        }}
                      >
                        {sub.slug}
                      </code>
                    </td>
                    <td>{sub.sort_order}</td>
                    <td>
                      <span
                        className={`status-badge ${sub.is_active === 0 ? 'inactive' : 'active'}`}
                      >
                        {sub.is_active === 0 ? 'Hidden' : 'Live'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn-action-edit"
                          title="Edit Subcategory"
                          onClick={() => openEditModal(sub)}
                        >
                          <i className="fa-solid fa-pen"></i>
                        </button>
                        <button
                          className="btn-action-delete"
                          title="Delete Subcategory"
                          onClick={() =>
                            handleDelete(sub.id, sub.name_english || sub.name_hindi)
                          }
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
        )}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="admin-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">
                {editingSub ? 'Edit Subcategory' : 'Create New Subcategory'}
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
                {feedback && (
                  <div className="login-alert" style={{ marginBottom: '16px', textAlign: 'left' }}>
                    {feedback}
                  </div>
                )}

                <div className="form-grid">
                  <div className="form-group full">
                    <label className="form-label">Parent Category *</label>
                    <select
                      className="form-input"
                      value={categoryId}
                      onChange={(e) => setCategoryId(Number(e.target.value))}
                      required
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name_english || c.name_hindi}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">English Name *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Chilli & Turmeric"
                      value={nameEnglish}
                      onChange={(e) => handleEnglishChange(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Hindi Name (Optional)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. मिर्च एवं हल्दी"
                      value={nameHindi}
                      onChange={(e) => setNameHindi(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Slug</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. chilli-turmeric"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Sort Order</label>
                    <input
                      type="number"
                      className="form-input"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(Number(e.target.value))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select
                      className="form-input"
                      value={isActive}
                      onChange={(e) => setIsActive(Number(e.target.value))}
                    >
                      <option value={1}>Live (Visible)</option>
                      <option value={0}>Hidden</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-admin-primary">
                  Save Subcategory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
