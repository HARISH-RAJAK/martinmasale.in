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
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sortOrder, setSortOrder] = useState(1);
  const [isActive, setIsActive] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const fetchCategories = async () => {
    setLoading(true);
    const res = await apiGetCategories(true, true);
    if (res.success && res.data && res.data.length > 0) {
      setCategories(res.data);
    } else {
      // Static default fallback matching Martin Masala packets
      setCategories([
        {
          id: 1,
          name_english: 'Organic Spices',
          name_hindi: 'ऑर्गेनिक मसाले',
          slug: 'ground',
          description: '100% pure stone-ground spices crafted from whole sun-dried chillies, turmeric, and coriander.',
          image_url: '/packets/red-chilli-powder.png',
          sort_order: 1,
          is_active: 1,
          product_count: 3,
        },
        {
          id: 2,
          name_english: 'Specialty Powders',
          name_hindi: 'स्पेशल पाउडर',
          slug: 'blend',
          description: 'Dehydrated aromatic ginger & garlic powders for authentic, convenient daily cooking.',
          image_url: '/packets/ginger-powder.png',
          sort_order: 2,
          is_active: 1,
          product_count: 2,
        },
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
    setDescription('');
    setImageUrl('/packets/red-chilli-powder.png');
    setSortOrder(categories.length + 1);
    setIsActive(1);
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = (cat: any) => {
    setEditingCat(cat);
    setNameHindi(cat.name_hindi || '');
    setNameEnglish(cat.name_english || '');
    setSlug(cat.slug || '');
    setDescription(cat.description || '');
    setImageUrl(cat.image_url || '');
    setSortOrder(cat.sort_order || 0);
    setIsActive(cat.is_active ?? 1);
    setFeedback(null);
    setModalOpen(true);
  };

  const handleEnglishChange = (val: string) => {
    setNameEnglish(val);
    if (!editingCat) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      );
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await apiUploadImage(file);
    if (res.success && res.data?.url) {
      setImageUrl(res.data.url);
    } else {
      alert(res.message || 'Category image upload failed.');
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const finalEnglish = nameEnglish.trim() || nameHindi.trim();
    const finalHindi = nameHindi.trim() || finalEnglish;

    const payload = {
      name_hindi: finalHindi,
      name_english: finalEnglish,
      slug:
        slug.trim() ||
        finalEnglish
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      description: description.trim(),
      image_url: imageUrl.trim() || '/packets/red-chilli-powder.png',
      sort_order: Number(sortOrder),
      is_active: Number(isActive),
    };

    let res;
    if (editingCat && editingCat.id) {
      res = await apiUpdateCategory({ ...payload, id: editingCat.id });
    } else {
      res = await apiCreateCategory(payload);
    }

    if (res.success) {
      setModalOpen(false);
      fetchCategories();
    } else {
      setFeedback(
        res.message || 'Could not save category. Please verify live PHP/MySQL connection.'
      );
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (
      !window.confirm(
        `Are you sure you want to delete "${name}"? Subcategories or products linked to it may also be affected.`
      )
    )
      return;
    const res = await apiDeleteCategory(id);
    if (res.success) {
      fetchCategories();
    } else {
      alert(res.message || 'Could not delete category.');
    }
  };

  return (
    <div className="admin-categories-view">
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontSize: '1.15rem', margin: 0, color: '#0F172A' }}>
            Category Management
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748B' }}>
            Create and organize main spice collections, descriptions, and category thumbnails.
          </p>
        </div>

        <button className="btn-admin-primary" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i>
          Add New Category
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
                <th>Image</th>
                <th>Category Name</th>
                <th>Slug</th>
                <th>Sort Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td>
                    <img
                      src={c.image_url || '/packets/red-chilli-powder.png'}
                      alt={c.name_english || c.name_hindi}
                      className="thumb-preview-img"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/packets/red-chilli-powder.png';
                      }}
                    />
                  </td>
                  <td>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>
                      {c.name_english || c.name_hindi}
                    </div>
                    {c.name_hindi && c.name_english && (
                      <div style={{ fontSize: '0.78rem', color: '#64748B' }}>{c.name_hindi}</div>
                    )}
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
                      {c.slug}
                    </code>
                  </td>
                  <td>{c.sort_order}</td>
                  <td>
                    <span className={`status-badge ${c.is_active === 0 ? 'inactive' : 'active'}`}>
                      {c.is_active === 0 ? 'Hidden' : 'Live'}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-action-edit"
                        title="Edit Category"
                        onClick={() => openEditModal(c)}
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button
                        className="btn-action-delete"
                        title="Delete Category"
                        onClick={() => handleDelete(c.id, c.name_english || c.name_hindi)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
                {editingCat ? 'Edit Category' : 'Create New Category'}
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
                  <div className="form-group">
                    <label className="form-label">English Name *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Organic Spices"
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
                      placeholder="e.g. ऑर्गेनिक मसाले"
                      value={nameHindi}
                      onChange={(e) => setNameHindi(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Slug (URL Identifier)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. organic-spices"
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

                  <div className="form-group full">
                    <label className="form-label">Category Thumbnail Image</label>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      {imageUrl && (
                        <img
                          src={imageUrl}
                          alt="Category preview"
                          style={{
                            width: '48px',
                            height: '48px',
                            objectFit: 'contain',
                            border: '1px solid #CBD5E1',
                            borderRadius: '6px',
                            background: '#F8FAFC',
                          }}
                        />
                      )}
                      <input
                        type="text"
                        className="form-input"
                        style={{ flex: 1 }}
                        placeholder="/packets/red-chilli-powder.png or uploaded image URL"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                      />
                      <label
                        style={{
                          background: '#F1F5F9',
                          padding: '9px 12px',
                          borderRadius: '6px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          border: '1px solid #CBD5E1',
                        }}
                      >
                        {uploading ? 'Uploading...' : 'Upload Photo'}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          style={{ display: 'none' }}
                          disabled={uploading}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="form-group full">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Short summary for this category..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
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
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
