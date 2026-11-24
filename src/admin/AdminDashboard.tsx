import React, { useState, useEffect } from 'react';
import './admin.css';
import { AdminLogin } from './AdminLogin';
import { AdminCategories } from './AdminCategories';
import { AdminSubcategories } from './AdminSubcategories';
import { AdminProducts } from './AdminProducts';
import { AdminBanners } from './AdminBanners';
import {
  getAdminToken,
  getAdminUser,
  removeAdminToken,
  apiGetCategories,
  apiGetSubcategories,
  apiGetProducts,
  apiGetBanners,
} from '../services/api';

type AdminTab = 'overview' | 'products' | 'categories' | 'subcategories' | 'banners';

export const AdminDashboard: React.FC<{ onExitAdmin?: () => void }> = ({ onExitAdmin }) => {
  const [admin, setAdmin] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState({
    productsCount: 6,
    categoriesCount: 3,
    subcategoriesCount: 4,
    bannersCount: 3,
  });

  useEffect(() => {
    const token = getAdminToken();
    const user = getAdminUser();
    if (token && user) {
      setAdmin(user);
    }
  }, []);

  const fetchOverviewStats = async () => {
    try {
      const [prodRes, catRes, subRes, banRes] = await Promise.all([
        apiGetProducts(undefined, undefined, true),
        apiGetCategories(true),
        apiGetSubcategories(undefined, true),
        apiGetBanners(undefined, true),
      ]);

      setStats({
        productsCount: prodRes.data?.length || 6,
        categoriesCount: catRes.data?.length || 3,
        subcategoriesCount: subRes.data?.length || 4,
        bannersCount: banRes.data?.length || 3,
      });
    } catch {
      // Keep defaults
    }
  };

  useEffect(() => {
    if (admin) {
      fetchOverviewStats();
    }
  }, [admin, activeTab]);

  const handleLogout = () => {
    removeAdminToken();
    setAdmin(null);
  };

  if (!admin) {
    return <AdminLogin onLoginSuccess={(u) => setAdmin(u)} />;
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <img src="/logo.png" alt="Martin Masale" className="admin-logo-img" />
          <div>
            <div className="admin-brand-title">Martin Masale</div>
            <span className="admin-brand-badge">ADMIN PORTAL</span>
          </div>
        </div>

        <ul className="admin-nav-list">
          <li
            className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fa-solid fa-chart-pie"></i>
            <span>डैशबोर्ड (Overview)</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <i className="fa-solid fa-box-open"></i>
            <span>उत्पाद प्रबंधन (Products)</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <i className="fa-solid fa-layer-group"></i>
            <span>कैटेगरी (Categories)</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'subcategories' ? 'active' : ''}`}
            onClick={() => setActiveTab('subcategories')}
          >
            <i className="fa-solid fa-sitemap"></i>
            <span>सब-कैटेगरी (Subcategories)</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'banners' ? 'active' : ''}`}
            onClick={() => setActiveTab('banners')}
          >
            <i className="fa-solid fa-images"></i>
            <span>होम बैनर्स (Banners)</span>
          </li>
        </ul>

        <div className="admin-sidebar-footer">
          <a
            href="/"
            onClick={(e) => {
              if (onExitAdmin) {
                e.preventDefault();
                onExitAdmin();
              }
            }}
            className="btn-view-site"
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
            <span>मुख्य वेबसाइट देखें</span>
          </a>

          <button type="button" className="btn-admin-logout" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>लॉगआउट (Logout)</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Area */}
      <main className="admin-main">
        {/* Top Header */}
        <header className="admin-topbar">
          <h1 className="admin-page-title">
            {activeTab === 'overview' && 'प्रशासन डैशबोर्ड (Overview)'}
            {activeTab === 'products' && 'उत्पाद प्रबंधन (Products Catalog)'}
            {activeTab === 'categories' && 'कैटेगरी प्रबंधन (Categories)'}
            {activeTab === 'subcategories' && 'सब-कैटेगरी प्रबंधन (Subcategories)'}
            {activeTab === 'banners' && 'होमपेज बैनर्स (Hero & Promo Banners)'}
          </h1>

          <div className="admin-user-pill">
            <i className="fa-solid fa-user-shield" style={{ color: '#630D0D' }}></i>
            <span>{admin.username || 'Admin'}</span>
          </div>
        </header>

        {/* Tab Content */}
        <div className="admin-content">
          {activeTab === 'overview' && (
            <div>
              {/* Stat Cards */}
              <div className="admin-stats-grid">
                <div className="admin-stat-card" onClick={() => setActiveTab('products')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap products">
                    <i className="fa-solid fa-box-open"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.productsCount}</span>
                    <span className="stat-label">कुल मसाले (Products)</span>
                  </div>
                </div>

                <div className="admin-stat-card" onClick={() => setActiveTab('categories')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap categories">
                    <i className="fa-solid fa-layer-group"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.categoriesCount}</span>
                    <span className="stat-label">श्रेणियां (Categories)</span>
                  </div>
                </div>

                <div className="admin-stat-card" onClick={() => setActiveTab('subcategories')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap subcategories">
                    <i className="fa-solid fa-sitemap"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.subcategoriesCount}</span>
                    <span className="stat-label">सब-कैटेगरी (Subcategories)</span>
                  </div>
                </div>

                <div className="admin-stat-card" onClick={() => setActiveTab('banners')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap banners">
                    <i className="fa-solid fa-images"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.bannersCount}</span>
                    <span className="stat-label">सक्रिय बैनर्स (Banners)</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions & Guidelines */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                <div className="admin-table-card" style={{ padding: '24px' }}>
                  <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', color: '#0F172A' }}>
                    त्वरित क्रियाएं (Quick Actions)
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button
                      type="button"
                      className="btn-admin-primary"
                      onClick={() => setActiveTab('products')}
                      style={{ justifyContent: 'center' }}
                    >
                      <i className="fa-solid fa-plus"></i> नया मसाला / उत्पाद जोड़ें
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setActiveTab('categories')}
                      style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <i className="fa-solid fa-layer-group"></i> नई कैटेगरी / सब-कैटेगरी बनाएं
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setActiveTab('banners')}
                      style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <i className="fa-solid fa-image"></i> होमपेज का नया स्लाइडर बैनर बदलें
                    </button>
                  </div>
                </div>

                <div className="admin-table-card" style={{ padding: '24px', background: '#FFFDF9', borderLeft: '4px solid #DDA018' }}>
                  <h3 style={{ margin: '0 0 10px', fontSize: '1.1rem', color: '#630D0D' }}>
                    बैकएंड MySQL जानकारी
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.5, margin: '0 0 12px' }}>
                    डेटाबेस स्कीमा <code>backend/schema.sql</code> में तैयार है। आप अपने MySQL (phpMyAdmin या CLI) में इसे इम्पोर्ट कर सकते हैं।
                  </p>
                  <ul style={{ fontSize: '0.82rem', color: '#334155', paddingLeft: '18px', margin: 0, lineHeight: 1.6 }}>
                    <li><strong>डेटाबेस नाम:</strong> <code>martin_masale</code></li>
                    <li><strong>कॉन्फ़िगरेशन:</strong> <code>backend/.env</code></li>
                    <li><strong>API URL:</strong> <code>backend/api/</code></li>
                    <li><strong>अपलोड फोल्डर:</strong> <code>backend/uploads/</code></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && <AdminProducts />}
          {activeTab === 'categories' && <AdminCategories />}
          {activeTab === 'subcategories' && <AdminSubcategories />}
          {activeTab === 'banners' && <AdminBanners />}
        </div>
      </main>
    </div>
  );
};
