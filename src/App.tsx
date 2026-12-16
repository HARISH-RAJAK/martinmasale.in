import { useState, useEffect } from 'react';
import './App.css';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { FeaturesBar } from './components/FeaturesBar';
import { ShopByCategory } from './components/ShopByCategory';
import { AboutRecipeBanner } from './components/AboutRecipeBanner';
import { ProductGrid } from './components/ProductGrid';
import { SpiceWheels } from './components/SpiceWheels';
import { PhoneShowcase } from './components/PhoneShowcase';
import { ProductDetailPage } from './components/ProductDetailPage';
import { Footer } from './components/Footer';
import { MobileDrawer } from './components/MobileDrawer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PRODUCTS, type Product } from './data/products';
import { AdminDashboard } from './admin/AdminDashboard';
import { apiGetProducts } from './services/api';

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>(PRODUCTS);

  // Hidden admin route checker
  const checkIsAdmin = () => {
    return (
      window.location.pathname.startsWith('/admin/martin') ||
      window.location.hash.startsWith('#admin/martin') ||
      window.location.hash === '#/admin/martin'
    );
  };

  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(checkIsAdmin);

  // Fetch dynamic products from backend API, fallback to PRODUCTS
  useEffect(() => {
    const fetchApiProducts = async () => {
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
            image: p.image || (p.images && p.images[0]?.image_url) || '/packets/red-chilli-powder.png',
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
        // Fallback
      }
    };

    fetchApiProducts();
  }, []);

  // Sync hash and pathname routing
  useEffect(() => {
    const handleLocationChange = () => {
      // Check admin route
      if (checkIsAdmin()) {
        setIsAdminRoute(true);
        return;
      } else {
        setIsAdminRoute(false);
      }

      // Check product detail route
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        const prodId = hash.replace('#product/', '');
        setSelectedProductId(prodId);
      } else if (hash === '' || hash === '#home' || hash === '#') {
        setSelectedProductId(null);
      }
    };

    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const handleSelectProduct = (productId: string) => {
    window.location.hash = `#product/${productId}`;
    setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    window.location.hash = '';
    setSelectedProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If viewing the hidden admin portal
  if (isAdminRoute) {
    return (
      <AdminDashboard
        onExitAdmin={() => {
          if (window.location.pathname.includes('/admin/martin')) {
            window.history.pushState(null, '', '/');
          }
          window.location.hash = '';
          setIsAdminRoute(false);
        }}
      />
    );
  }

  const activeProduct = allProducts.find((p) => p.id === selectedProductId) || PRODUCTS.find((p) => p.id === selectedProductId);

  return (
    <div className="app-container">
      {/* 1. Top Announcement Bar */}
      <TopBar />

      {/* 2. Main Navigation Bar */}
      <Navbar onOpenDrawer={() => setIsDrawerOpen(true)} />

      {/* Main Content Area */}
      <main>
        {activeProduct ? (
          /* ========================================================
             PRODUCT DETAIL VIEW (नया पेज - ग्राम, कीमत, विवरण आदि)
             ======================================================== */
          <ProductDetailPage
            product={activeProduct}
            allProducts={allProducts}
            onBack={handleBackToCatalog}
            onSelectProduct={handleSelectProduct}
          />
        ) : (
          /* ========================================================
             HOME PAGE CATALOG VIEW
             ======================================================== */
          <>
            {/* 3. Hero Section Banner Slider (Right-to-Left) */}
            <HeroSlider />

            {/* 4. Heritage Trust Badges Ribbon */}
            <FeaturesBar />

            {/* 5. Shop By Category Section */}
            <ShopByCategory onSelectCategory={(catId) => {
              const pool = allProducts && allProducts.length > 0 ? allProducts : PRODUCTS;
              const matched = pool.find((p) => p.id === catId || p.id.startsWith(catId.replace('-powder', '')));
              if (matched) handleSelectProduct(matched.id);
            }} />

            {/* 6. About & Recipes Banner Section (Edge-to-Edge) */}
            <AboutRecipeBanner />

            {/* 7. Product Showcase Grid (कीमत, ग्राम, विवरण, कार्ट) */}
            <ProductGrid
              onSelectProduct={handleSelectProduct}
              products={allProducts}
            />

            {/* 8. Dual Rotating Spice Wheels Showcase */}
            <SpiceWheels />

            {/* 9. Mobile Screen Gallery (16 Cards Strip Showcase) */}
            <PhoneShowcase />

            {/* Empty Content Canvas for Next Sections */}
            <section className="content-area-spacer" id="contentArea"></section>
          </>
        )}
      </main>

      {/* 9. Site Footer */}
      <Footer />

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* 10. Sticky Mobile Bottom Navigation Bar (Phone users only) */}
      <MobileBottomBar
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onGoHome={handleBackToCatalog}
      />
    </div>
  );
}

export default App;
