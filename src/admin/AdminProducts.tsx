import React, { useState, useEffect } from 'react';
import { apiGetProducts, apiGetCategories, apiDeleteProduct } from '../services/api';
import { PRODUCTS } from '../data/products';
import { AdminProductForm } from './AdminProductForm';

export const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  const loadData = async () => {
    setLoading(true);
    const [prodRes, catRes] = await Promise.all([
      apiGetProducts(selectedCat ? Number(selectedCat) : undefined, undefined, true),
      apiGetCategories(true),
    ]);

    if (prodRes.success && prodRes.data && prodRes.data.length > 0) {
      setProducts(prodRes.data);
    } else {
      // Local catalog fallback if backend database has not been seeded yet
      setProducts(
        PRODUCTS.map((p, idx) => ({
          id: idx + 1,
          name_hindi: p.nameHindi,
          name_english: p.nameEnglish,
          slug: p.id,
          category_id: p.category === 'ground' ? 1 : 2,
          category_name_hindi: p.category === 'ground' ? 'Organic Spices' : 'Specialty Powders',
          tag: p.tagEn || p.tag,
          rating: p.rating,
          review_count: p.reviewCount,
          image: p.image,
          variants: p.variants,
          features: p.featuresEn || p.features,
          short_desc: p.shortDescEn || p.shortDesc,
          full_desc: p.fullDescEn || p.fullDesc,
          ingredients: p.ingredientsEn || p.ingredients,
          how_to_use: p.howToUseEn || p.howToUse,
          fssai_number: p.fssaiNumber,
          shelf_life: p.shelfLifeEn || p.shelfLife,
          is_active: 1,
          is_featured: 1,
        }))
      );
    }

    if (catRes.success && catRes.data) {
      setCategories(catRes.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [selectedCat]);

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    const res = await apiDeleteProduct(id);
    if (res.success) {
      loadData();
    } else {
      alert(res.message || 'Could not delete product. Please make sure you are logged in to the live PHP backend.');
    }
  };

  const filteredProducts = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      (p.name_english && p.name_english.toLowerCase().includes(q)) ||
      (p.name_hindi && p.name_hindi.toLowerCase().includes(q)) ||
      (p.slug && p.slug.toLowerCase().includes(q))
    );
  });

  return (
    <div className="admin-products-view">
      <div className="admin-section-header">
        <div className="admin-filters-row">
          <input
            type="text"
            className="admin-search-input"
            placeholder="Search spice by name or slug..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="admin-select"
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name_english || c.name_hindi}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn-admin-primary"
          onClick={() => {
            setEditingProduct(null);
            setFormOpen(true);
          }}
        >
          <i className="fa-solid fa-plus"></i>
          Add New Spice Packet
        </button>
      </div>

      <div className="admin-table-card">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748B' }}>
            <i className="fa-solid fa-spinner fa-spin fa-2x"></i>
            <p style={{ marginTop: '10px' }}>Loading product catalog...</p>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Variants & Pricing</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: '#94A3B8' }}>
                    No spice products found matching your filter.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const firstImg =
                    p.image ||
                    (p.images && p.images[0]?.image_url) ||
                    '/packets/red-chilli-powder.png';
                  const variantsCount = p.variants?.length || 0;
                  const firstVar = p.variants?.[0];

                  return (
                    <tr key={p.id}>
                      <td>
                        <img
                          src={firstImg}
                          alt={p.name_english || p.name_hindi}
                          className="thumb-preview-img"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/packets/red-chilli-powder.png';
                          }}
                        />
                      </td>
                      <td>
                        <div style={{ fontWeight: 700, color: '#0F172A' }}>
                          {p.name_english || p.name_hindi}
                        </div>
                        {p.name_hindi && p.name_english && (
                          <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
                            {p.name_hindi}
                          </div>
                        )}
                        {p.tag && (
                          <span
                            style={{
                              fontSize: '0.68rem',
                              background: '#FEF3C7',
                              color: '#92400E',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontWeight: 700,
                              marginTop: '3px',
                              display: 'inline-block',
                            }}
                          >
                            {p.tag}
                          </span>
                        )}
                      </td>
                      <td>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#007B43' }}>
                          {p.category_name_english || p.category_name_hindi || 'Organic Spices'}
                        </span>
                      </td>
                      <td>
                        {firstVar ? (
                          <div>
                            <span style={{ fontWeight: 700 }}>₹{firstVar.price}</span>{' '}
                            <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                              ({firstVar.weight})
                            </span>
                            {variantsCount > 1 && (
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  color: '#0369A1',
                                  display: 'block',
                                }}
                              >
                                +{variantsCount - 1} more pack sizes
                              </span>
                            )}
                          </div>
                        ) : (
                          <span style={{ color: '#94A3B8', fontSize: '0.78rem' }}>
                            No pack sizes
                          </span>
                        )}
                      </td>
                      <td>
                        <span style={{ color: '#D97706', fontWeight: 700 }}>★ {p.rating}</span>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            color: '#64748B',
                            display: 'block',
                          }}
                        >
                          ({p.review_count || 0} reviews)
                        </span>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${p.is_active === 0 ? 'inactive' : 'active'}`}
                        >
                          {p.is_active === 0 ? 'Hidden' : 'Live'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn-action-edit"
                            title="Edit Product"
                            onClick={() => {
                              setEditingProduct(p);
                              setFormOpen(true);
                            }}
                          >
                            <i className="fa-solid fa-pen"></i>
                          </button>
                          <button
                            className="btn-action-delete"
                            title="Delete Product"
                            onClick={() =>
                              handleDelete(p.id, p.name_english || p.name_hindi)
                            }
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
        )}
      </div>

      {formOpen && (
        <AdminProductForm
          initialProduct={editingProduct}
          onClose={() => {
            setFormOpen(false);
            setEditingProduct(null);
          }}
          onSaved={() => {
            setFormOpen(false);
            setEditingProduct(null);
            loadData();
          }}
        />
      )}
    </div>
  );
};
