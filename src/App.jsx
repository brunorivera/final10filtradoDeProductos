import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SearchPage from './pages/SearchPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import ReturnsPolicyPage from './pages/ReturnsPolicyPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import AccountPage from './pages/AccountPage';
import NewProductsPage from './pages/NewProductsPage';
import OffersPage from './pages/OffersPage';
import CartPage from './pages/CartPage';
import ProductsPage from './pages/ProductsPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/c/:categoryId" element={<CategoryPage />} />
          <Route path="/nuevos-productos" element={<NewProductsPage />} />
          <Route path="/ofertas" element={<OffersPage />} />
          <Route path="/p/:productId" element={<ProductDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/returns" element={<ReturnsPolicyPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/mi-cuenta" element={<AccountPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;