import React, { useState, useEffect } from 'react';
import { apiGetProducts, apiGetCategories, apiDeleteProduct } from '../services/api';
import { AdminProductForm } from './AdminProductForm';
import { PRODUCTS } from '../data/products';

export const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<number | 0>(0);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  const loadProducts = async () => {
    setLoading(true);
    const catRes = await apiGetCategories(true);
    if (catRes.success && catRes.data) {
      setCategories(catRes.data);
    }

    const res = await apiGetProducts(selectedCat || undefined, undefined, true);
    if (res.success && res.data && res.data.length > 0) {
      setProducts(res.data);
    } else {
      // Fallback to initial PRODUCTS data so table always displays items
      const fallbackList = PRODUCTS.map((p, idx) => ({
        id: idx + 1,
        name_hindi: p.nameHindi,
        name_english: p.nameEnglish,
        slug: p.id,
        category_name_hindi: p.category === 'ground' ? 'पिसे मसाले' : 'मिश्रित व शाही मसाले',
        category_id: p.category === 'ground' ? 1 : 2,
        tag: p.tag || '100% शुद्ध',
        rating: p.rating,
        review_count: p.reviewCount,
        image: p.image,
        variants: p.variants,
        features: p.features,
        short_desc: p.shortDesc,
        full_desc: p.fullDesc,
        ingredients: p.ingredients,
        how_to_use: p.howToUse,
        fssai_number: p.fssaiNumber,
        shelf_life: p.shelfLife,
        is_active: 1,
        is_featured: 1,
      }));
      setProducts(fallbackList);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, [selectedCat]);

  const openAddForm = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const openEditForm = (prod: any) => {
    setEditingProduct(prod);
    setFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('क्या आप वाकई इस उत्पाद को हटाना चाहते हैं?')) return;
    const res = await apiDeleteProduct(id);
    if (res.success) {
      loadProducts();
    } else {
      alert(res.message);
    }
  };

  const filteredProducts = products.filter((p) => {
    const term = search.toLowerCase();
    const nameH = (p.name_hindi || p.nameHindi || '').toLowerCase();
    const nameE = (p.name_english || p.nameEnglish || '').toLowerCase();
    return nameH.includes(term) || nameE.includes(term);
  });

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.25rem', color: '#0F172A' }}>
            उत्पाद प्रबंधन (Products Catalog)
          </h2>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748B' }}>
            सभी मसाले, वजन/कीमत, टैग, रेटिंग, विवरण और तस्वीरें जोड़ें या बदलें
          </p>
        </div>

        <div className="admin-filters-row">
          <input
            type="text"
            className="admin-search-input"
            placeholder="🔍 उत्पाद खोजें..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="admin-select"
            value={selectedCat}
            onChange={(e) => setSelectedCat(Number(e.target.value))}
          >
            <option value={0}>सभी श्रेणियां</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name_hindi}
              </option>
            ))}
          </select>

          <button type="button" className="btn-admin-primary" onClick={openAddForm}>
            <i className="fa-solid fa-plus"></i> नया मसाला जोड़ें
          </button>
        </div>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>फोटो</th>
              <th>मसाले का नाम</th>
              <th>कैटेगरी</th>
              <th>टैग</th>
              <th>रेटिंग (स्टार्स)</th>
              <th>वजन / कीमतें (Variants)</th>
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
            ) : filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '30px' }}>
                  कोई उत्पाद नहीं मिला।
                </td>
              </tr>
            ) : (
              filteredProducts.map((p) => {
                const variantsList = p.variants || [];
                const firstVar = variantsList[0] || { weight: '100g', price: 0 };
                const lastVar = variantsList[variantsList.length - 1] || firstVar;

                return (
                  <tr key={p.id || p.slug}>
                    <td>
                      <img
                        src={p.image || p.image_url || (p.images && p.images[0]?.image_url) || '/categories/lalmirch.png'}
                        alt={p.name_hindi || p.nameHindi}
                        className="thumb-preview-img"
                      />
                    </td>
                    <td>
                      <div>
                        <strong>{p.name_hindi || p.nameHindi}</strong>
                        <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
                          {p.name_english || p.nameEnglish}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.82rem', color: '#630D0D', fontWeight: 600 }}>
                        {p.category_name_hindi || (p.category === 'ground' ? 'पिसे मसाले' : 'मिश्रित मसाले')}
                      </span>
                      {p.subcategory_name_hindi && (
                        <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>
                          {p.subcategory_name_hindi}
                        </div>
                      )}
                    </td>
                    <td>
                      {p.tag ? (
                        <span style={{ background: '#FEF3C7', color: '#92400E', padding: '2px 8px', borderRadius: '12px', fontSize: '0.74rem', fontWeight: 700 }}>
                          {p.tag}
                        </span>
                      ) : (
                        <span style={{ color: '#CBD5E1' }}>—</span>
                      )}
                    </td>
                    <td>
                      <span style={{ color: '#D97706', fontWeight: 700 }}>★ {p.rating}</span>
                      <span style={{ fontSize: '0.74rem', color: '#94A3B8', marginLeft: '4px' }}>
                        ({p.review_count || p.reviewCount})
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.82rem' }}>
                        <strong>₹{firstVar.price}</strong>
                        {variantsList.length > 1 && ` - ₹${lastVar.price}`}
                        <div style={{ fontSize: '0.72rem', color: '#64748B' }}>
                          {variantsList.map((v: any) => v.weight).join(', ')}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${p.is_active !== 0 ? 'active' : 'inactive'}`}>
                        {p.is_active !== 0 ? 'सक्रिय' : 'बंद'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn-action-edit"
                          onClick={() => openEditForm(p)}
                          title="एडिट करें"
                        >
                          <i className="fa-solid fa-pen"></i>
                        </button>
                        <button
                          type="button"
                          className="btn-action-delete"
                          onClick={() => handleDelete(p.id)}
                          title="डिलीट करें"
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

      {/* Product Form Modal */}
      {formOpen && (
        <AdminProductForm
          initialProduct={editingProduct}
          onClose={() => setFormOpen(false)}
          onSaved={() => loadProducts()}
        />
      )}
    </div>
  );
};
