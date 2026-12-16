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
  apiVerifyToken,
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
    productsCount: 5,
    categoriesCount: 2,
    subcategoriesCount: 2,
    bannersCount: 4,
  });

  useEffect(() => {
    const token = getAdminToken();
    const user = getAdminUser();
    if (!token || !user) return;

    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (token.startsWith('mock_session_token_') && !isLocalHost) {
      removeAdminToken();
      return;
    }

    setAdmin(user);

    if (!token.startsWith('mock_session_token_')) {
      apiVerifyToken().then((res) => {
        if (!res.success && res.message && res.message.toLowerCase().includes('unauthorized')) {
          removeAdminToken();
          setAdmin(null);
        }
      });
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
        productsCount: prodRes.data?.length || 5,
        categoriesCount: catRes.data?.length || 2,
        subcategoriesCount: subRes.data?.length || 2,
        bannersCount: banRes.data?.length || 4,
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
          <img src="/logo-icon.png" alt="Martin Masala™" className="admin-logo-img" />
          <div>
            <div className="admin-brand-title">Martin Masala™</div>
            <span className="admin-brand-badge">ADMIN PORTAL</span>
          </div>
        </div>

        <ul className="admin-nav-list">
          <li
            className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fa-solid fa-chart-pie"></i>
            <span>Dashboard Overview</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <i className="fa-solid fa-box-open"></i>
            <span>Products & Packets</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <i className="fa-solid fa-layer-group"></i>
            <span>Categories</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'subcategories' ? 'active' : ''}`}
            onClick={() => setActiveTab('subcategories')}
          >
            <i className="fa-solid fa-sitemap"></i>
            <span>Subcategories</span>
          </li>

          <li
            className={`admin-nav-item ${activeTab === 'banners' ? 'active' : ''}`}
            onClick={() => setActiveTab('banners')}
          >
            <i className="fa-solid fa-images"></i>
            <span>Banners & Promo</span>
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
            <span>View Live Website</span>
          </a>

          <button type="button" className="btn-admin-logout" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Area */}
      <main className="admin-main">
        {/* Top Header */}
        <header className="admin-topbar">
          <h1 className="admin-page-title">
            {activeTab === 'overview' && 'Dashboard Overview'}
            {activeTab === 'products' && 'Products Catalog Management'}
            {activeTab === 'categories' && 'Categories Management'}
            {activeTab === 'subcategories' && 'Subcategories Management'}
            {activeTab === 'banners' && 'Banners & Media Management'}
          </h1>

          <div className="admin-user-pill">
            <i className="fa-solid fa-user-shield" style={{ color: '#007B43' }}></i>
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
                    <span className="stat-label">Total Products</span>
                  </div>
                </div>

                <div className="admin-stat-card" onClick={() => setActiveTab('categories')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap categories">
                    <i className="fa-solid fa-layer-group"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.categoriesCount}</span>
                    <span className="stat-label">Categories</span>
                  </div>
                </div>

                <div className="admin-stat-card" onClick={() => setActiveTab('subcategories')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap subcategories">
                    <i className="fa-solid fa-sitemap"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.subcategoriesCount}</span>
                    <span className="stat-label">Subcategories</span>
                  </div>
                </div>

                <div className="admin-stat-card" onClick={() => setActiveTab('banners')} style={{ cursor: 'pointer' }}>
                  <div className="stat-icon-wrap banners">
                    <i className="fa-solid fa-images"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{stats.bannersCount}</span>
                    <span className="stat-label">Active Banners</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions & Backend Info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                <div className="admin-table-card" style={{ padding: '24px' }}>
                  <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', color: '#0F172A' }}>
                    Quick Actions
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button
                      type="button"
                      className="btn-admin-primary"
                      onClick={() => setActiveTab('products')}
                      style={{ justifyContent: 'center' }}
                    >
                      <i className="fa-solid fa-plus"></i> Add or Edit Spice Product
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setActiveTab('banners')}
                      style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <i className="fa-solid fa-image"></i> Upload Desktop / Mobile / Promo Banners
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setActiveTab('categories')}
                      style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <i className="fa-solid fa-layer-group"></i> Manage Categories & Subcategories
                    </button>
                  </div>
                </div>

                <div className="admin-table-card" style={{ padding: '24px', background: '#FAF8F4', borderLeft: '4px solid #007B43' }}>
                  <h3 style={{ margin: '0 0 10px', fontSize: '1.1rem', color: '#007B43' }}>
                    Backend & Media Upload Info
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.5, margin: '0 0 12px' }}>
                    All uploaded product images, desktop & mobile hero banners, promo banners, and gallery strip images are stored directly on your server and synced via MySQL.
                  </p>
                  <ul style={{ fontSize: '0.82rem', color: '#334155', paddingLeft: '18px', margin: 0, lineHeight: 1.6 }}>
                    <li><strong>Database Schema:</strong> <code>backend/schema.sql</code></li>
                    <li><strong>API Endpoints:</strong> <code>backend/api/</code></li>
                    <li><strong>Image Upload Path:</strong> <code>backend/uploads/</code> (Max 10MB)</li>
                    <li><strong>Supported Formats:</strong> JPG, PNG, WEBP, GIF</li>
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
