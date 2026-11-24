import React, { useState, useEffect } from 'react';
import type { Product } from '../data/products';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { apiGetProducts } from '../services/api';

interface ProductGridProps {
  onSelectProduct: (productId: string) => void;
  onAddToCart?: (product: Product, weight: string, price: number) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  onSelectProduct,
  onAddToCart,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ground' | 'blend'>('all');
  const [allProducts, setAllProducts] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    const loadApiProducts = async () => {
      try {
        const res = await apiGetProducts();
        if (res.success && res.data && res.data.length > 0) {
          const mapped: Product[] = res.data.map((p: any) => ({
            id: p.slug || String(p.id),
            nameHindi: p.name_hindi,
            nameEnglish: p.name_english,
            category: p.category_id === 2 ? 'blend' : 'ground',
            categoryLabelHindi: p.category_name_hindi || 'पिसे मसाले',
            tag: p.tag,
            image: p.image || (p.images && p.images[0]?.image_url) || '/categories/lalmirch.png',
            rating: Number(p.rating) || 5.0,
            reviewCount: Number(p.review_count) || 0,
            shortDesc: p.short_desc || '',
            fullDesc: p.full_desc || '',
            features: p.features || [],
            ingredients: p.ingredients || '',
            howToUse: p.how_to_use || '',
            fssaiNumber: p.fssai_number || '10020051003421',
            shelfLife: p.shelf_life || '12 महीने',
            variants: p.variants && p.variants.length > 0 ? p.variants.map((v: any) => ({
              weight: v.weight,
              price: Number(v.price),
              mrp: Number(v.mrp),
              inStock: v.in_stock !== 0,
            })) : [
              { weight: '100g', price: 48, mrp: 60, inStock: true },
            ],
          }));
          setAllProducts(mapped);
        }
      } catch {
        // Fallback to static PRODUCTS
      }
    };
    loadApiProducts();
  }, []);

  const filteredProducts = allProducts.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section className="product-showcase-section" id="product-catalog" aria-label="Our Products">
      <div className="product-showcase-container">
        {/* Section Header with Heritage Ornamentation */}
        <div className="showcase-header-wrap">
          <div className="ornamental-line-box">
            <span className="ornament-line to-right"></span>
            <span className="ornament-diamond">❖</span>
          </div>

          <div className="showcase-title-box">
            <span className="showcase-eyebrow">शुद्धता और स्वाद का अटूट विश्वास</span>
            <h2 className="showcase-main-heading">मार्टिन विशेष मसाले</h2>
          </div>

          <div className="ornamental-line-box">
            <span className="ornament-diamond">❖</span>
            <span className="ornament-line to-left"></span>
          </div>
        </div>

        <p className="showcase-subheading">
          भारतीय खेतों से सीधे चुने गए साबुत मसालों को पारंपरिक तकनीक से पीसकर तैयार किया गया।
        </p>

        {/* Filter Tabs */}
        <div className="product-filter-tabs">
          <button
            type="button"
            className={`filter-tab-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            सभी मसाले ({PRODUCTS.length})
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${activeFilter === 'ground' ? 'active' : ''}`}
            onClick={() => setActiveFilter('ground')}
          >
            पिसे मसाले (Ground Spices)
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${activeFilter === 'blend' ? 'active' : ''}`}
            onClick={() => setActiveFilter('blend')}
          >
            मिश्रित व शाही मसाले (Blends)
          </button>
        </div>

        {/* Products Grid */}
        <div className="products-cards-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};