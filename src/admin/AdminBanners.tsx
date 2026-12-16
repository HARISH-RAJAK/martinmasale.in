import React, { useState, useEffect } from 'react';
import {
  apiGetBanners,
  apiCreateBanner,
  apiUpdateBanner,
  apiDeleteBanner,
  apiUploadImage,
} from '../services/api';

export const AdminBanners: React.FC = () => {
  const [banners, setBanners] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<any | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [mobileImageUrl, setMobileImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('#');
  const [bannerType, setBannerType] = useState('hero');
  const [sortOrder, setSortOrder] = useState(1);
  const [isActive, setIsActive] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [uploadingMobile, setUploadingMobile] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const fetchBanners = async () => {
    setLoading(true);
    const res = await apiGetBanners(undefined, true);
    if (res.success && res.data && res.data.length > 0) {
      setBanners(res.data);
    } else {
      setBanners([
        { id: 1, title: 'Martin Masala™ Collection Banner 1', image_url: '/1.png', mobile_image_url: '/mobile-1.png', link_url: '#product-catalog', banner_type: 'hero', sort_order: 1, is_active: 1 },
        { id: 2, title: 'Farm-Fresh Turmeric & Chilli Banner', image_url: '/2.png', mobile_image_url: '/mobile-2.png', link_url: '#product-catalog', banner_type: 'hero', sort_order: 2, is_active: 1 },
        { id: 3, title: 'Specialty Organic Range Banner', image_url: '/3.png', mobile_image_url: '/mobile-3.png', link_url: '#product-catalog', banner_type: 'hero', sort_order: 3, is_active: 1 },
        { id: 4, title: 'About & Recipes Promo Banner', image_url: '/about-recipes-banner.jpg', mobile_image_url: '', link_url: '#recipes', banner_type: 'promo', sort_order: 4, is_active: 1 },
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const openAddModal = () => {
    setEditingBanner(null);
    setTitle('');
    setImageUrl('/1.png');
    setMobileImageUrl('/mobile-1.png');
    setLinkUrl('#product-catalog');
    setBannerType('hero');
    setSortOrder(banners.length + 1);
    setIsActive(1);
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = (b: any) => {
    setEditingBanner(b);
    setTitle(b.title);
    setImageUrl(b.image_url);
    setMobileImageUrl(b.mobile_image_url || '');
    setLinkUrl(b.link_url || '#');
    setBannerType(b.banner_type || 'hero');
    setSortOrder(b.sort_order || 0);
    setIsActive(b.is_active);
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
      alert(res.message || 'Desktop banner image upload failed.');
    }
    setUploading(false);
  };

  const handleMobileFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMobile(true);
    const res = await apiUploadImage(file);
    if (res.success && res.data?.url) {
      setMobileImageUrl(res.data.url);
    } else {
      alert(res.message || 'Mobile banner image upload failed.');
    }
    setUploadingMobile(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      title,
      image_url: imageUrl,
      mobile_image_url: mobileImageUrl || null,
      link_url: linkUrl,
      banner_type: bannerType,
      sort_order: sortOrder,
      is_active: isActive,
    };

    if (editingBanner) {
      const res = await apiUpdateBanner({ ...payload, id: editingBanner.id });
      if (res.success) {
        setModalOpen(false);
        fetchBanners();
      } else {
        setFeedback(res.message || 'Failed to update banner.');
      }
    } else {
      const res = await apiCreateBanner(payload);
      if (res.success) {
        setModalOpen(false);
        fetchBanners();
      } else {
        setFeedback(res.message || 'Failed to create banner.');
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this banner?')) return;
    const res = await apiDeleteBanner(id);
    if (res.success) {
      fetchBanners();
    } else {
      alert(res.message || 'Delete failed.');
    }
  };

  const getTypeBadge = (type: string) => {
    if (type === 'hero') return { label: 'Hero Slider', bg: '#ECFDF5', color: '#007B43' };
    if (type === 'promo') return { label: 'About & Recipes Promo', bg: '#FEF3C7', color: '#92400E' };
    return { label: 'Gallery / Strip Card', bg: '#EFF6FF', color: '#1D4ED8' };
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.25rem', color: '#0F172A' }}>
            Banners & Media Management
          </h2>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748B' }}>
            Upload and manage Hero Slider banners (Desktop & Mobile), About/Recipes Promo banners, and Strip Gallery images
          </p>
        </div>

        <button type="button" className="btn-admin-primary" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i> Add New Banner
        </button>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '140px' }}>Preview (Desktop / Mobile)</th>
              <th>Banner Title</th>
              <th>Placement Type</th>
              <th>Target Link</th>
              <th>Order</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '30px' }}>
                  Loading banners...
                </td>
              </tr>
            ) : banners.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '30px' }}>
                  No banners found. Click "Add New Banner" to upload one.
                </td>
              </tr>
            ) : (
              banners.map((b) => {
                const badge = getTypeBadge(b.banner_type);
                return (
                  <tr key={b.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <img
                          src={b.image_url}
                          alt={b.title}
                          title="Desktop Banner"
                          style={{ width: '85px', height: '42px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #CBD5E1' }}
                        />
                        {b.mobile_image_url && (
                          <img
                            src={b.mobile_image_url}
                            alt="Mobile Banner"
                            title="Mobile Banner (3:4)"
                            style={{ width: '32px', height: '42px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #CBD5E1' }}
                          />
                        )}
                      </div>
                    </td>
                    <td>
                      <strong>{b.title}</strong>
                    </td>
                    <td>
                      <span style={{ background: badge.bg, color: badge.color, padding: '3px 10px', borderRadius: '12px', fontSize: '0.74rem', fontWeight: 700 }}>
                        {badge.label}
                      </span>
                    </td>
                    <td>
                      <code>{b.link_url}</code>
                    </td>
                    <td>{b.sort_order}</td>
                    <td>
                      <span className={`status-badge ${b.is_active ? 'active' : 'inactive'}`}>
                        {b.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn-action-edit"
                          onClick={() => openEditModal(b)}
                          title="Edit Banner"
                        >
                          <i className="fa-solid fa-pen"></i>
                        </button>
                        <button
                          type="button"
                          className="btn-action-delete"
                          onClick={() => handleDelete(b.id)}
                          title="Delete Banner"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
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
                {editingBanner ? 'Edit Banner' : 'Add New Banner'}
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
                    <label className="form-label">Banner Title: *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Martin Masala™ Pure Spices Hero Banner"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Banner Placement Type:</label>
                    <select
                      className="admin-select"
                      value={bannerType}
                      onChange={(e) => setBannerType(e.target.value)}
                    >
                      <option value="hero">Hero Slider Carousel (Top Banner)</option>
                      <option value="promo">About & Recipes Promo Banner</option>
                      <option value="strip">Gallery Strip & Wheels Card</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Sort Order:</label>
                    <input
                      type="number"
                      className="form-input"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(Number(e.target.value))}
                    />
                  </div>

                  <div className="form-group full">
                    <label className="form-label">Desktop / Primary Image (e.g. 1792×592 for Hero, 2544×416 for Promo): *</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input
                        type="text"
                        className="form-input"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="/1.png or https://..."
                        style={{ flex: 1 }}
                        required
                      />
                      <label
                        className="btn-secondary"
                        style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', whiteSpace: 'nowrap' }}
                      >
                        {uploading ? 'Uploading...' : '📁 Upload Photo'}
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
                      <div style={{ marginTop: '10px' }}>
                        <img
                          src={imageUrl}
                          alt="Banner Preview"
                          style={{ maxWidth: '100%', maxHeight: '120px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #CBD5E1' }}
                        />
                      </div>
                    )}
                  </div>

                  {bannerType === 'hero' && (
                    <div className="form-group full">
                      <label className="form-label">Mobile Banner Image (Optional — Portrait 720×960 / 3:4 ratio):</label>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <input
                          type="text"
                          className="form-input"
                          value={mobileImageUrl}
                          onChange={(e) => setMobileImageUrl(e.target.value)}
                          placeholder="/mobile-1.png or https://..."
                          style={{ flex: 1 }}
                        />
                        <label
                          className="btn-secondary"
                          style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', whiteSpace: 'nowrap' }}
                        >
                          {uploadingMobile ? 'Uploading...' : '📱 Mobile Photo'}
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleMobileFileUpload}
                            disabled={uploadingMobile}
                          />
                        </label>
                      </div>

                      {mobileImageUrl && (
                        <div style={{ marginTop: '10px' }}>
                          <img
                            src={mobileImageUrl}
                            alt="Mobile Banner Preview"
                            style={{ width: '90px', height: '120px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #CBD5E1' }}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="form-group full">
                    <label className="form-label">Redirect / Target Link URL:</label>
                    <input
                      type="text"
                      className="form-input"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      placeholder="#product-catalog or #product/red-chilli-powder"
                    />
                  </div>

                  <div className="form-group full">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={isActive === 1}
                        onChange={(e) => setIsActive(e.target.checked ? 1 : 0)}
                      />
                      <span className="form-label" style={{ margin: 0 }}>Active (Show on Website)</span>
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
                  Cancel
                </button>
                <button type="submit" className="btn-admin-primary">
                  {editingBanner ? 'Update Banner' : 'Save Banner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
