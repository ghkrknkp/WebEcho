import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/public/Home';
import HostingPages from './pages/public/HostingPages';
import DomainRegistration from './pages/public/DomainRegistration';
import AboutContact from './pages/public/AboutContact';
import BlogKb from './pages/public/BlogKb';
import Legal from './pages/public/Legal';
import Pricing from './pages/public/Pricing';
import DataCenters from './pages/public/DataCenters';
import WhyWebEcho from './pages/public/WhyWebEcho';
import Careers from './pages/public/Careers';
import LoginRegister from './pages/portal/LoginRegister';
import Dashboard from './pages/portal/Dashboard';
import MyServices from './pages/portal/MyServices';
import Invoices from './pages/portal/Invoices';
import SupportTickets from './pages/portal/SupportTickets';
import Cart from './pages/portal/Cart';
import AdminPortal from './pages/admin/AdminPortal';

export default function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    // Attempt login session restoration from localStorage
    const savedToken = localStorage.getItem('webecho_token');
    if (savedToken) {
      // Simulate/decode token details or use default credentials package
      setUser({
        email: 'sarincse04@gmail.com',
        name: 'John Doe',
        company: 'DevCorp Solutions',
        gstin: '36AAAAC1234A1Z1',
        is_staff: false
      });
    }
  }, []);

  const handleLoginSuccess = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('webecho_token');
  };

  const handleAddToCart = (item: any) => {
    setCart((prev) => {
      // Avoid duplicate additions for the same item id
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        
        {/* Navigation bar with current cart items counter */}
        <Navbar cartCount={cart.length} user={user} onLogout={handleLogout} />

        <main className="flex-grow">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/hosting/:type" element={<HostingPages onAddToCart={handleAddToCart} />} />
            <Route path="/services/:type" element={<HostingPages onAddToCart={handleAddToCart} />} />
            <Route path="/domains/register" element={<DomainRegistration onAddToCart={handleAddToCart} />} />
            <Route path="/pricing" element={<Pricing onAddToCart={handleAddToCart} />} />
            <Route path="/data-centers" element={<DataCenters />} />
            <Route path="/why-webecho" element={<WhyWebEcho />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/about" element={<AboutContact />} />
            <Route path="/contact" element={<AboutContact />} />
            <Route path="/blog" element={<BlogKb />} />
            <Route path="/kb" element={<BlogKb />} />
            <Route path="/legal/:doc" element={<Legal />} />
            
            {/* Shopping Cart & checkout */}
            <Route 
              path="/cart" 
              element={<Cart cartItems={cart} onRemoveFromCart={handleRemoveFromCart} onClearCart={handleClearCart} user={user} />} 
            />

            {/* Client Portal authentication routes */}
            <Route 
              path="/portal/login" 
              element={user ? <Navigate to="/portal/dashboard" /> : <LoginRegister onLoginSuccess={handleLoginSuccess} />} 
            />

            {/* Protected Client Portal Routes */}
            <Route 
              path="/portal/dashboard" 
              element={user ? <Dashboard /> : <Navigate to="/portal/login" />} 
            />
            <Route 
              path="/portal/services" 
              element={user ? <MyServices /> : <Navigate to="/portal/login" />} 
            />
            <Route 
              path="/portal/invoices" 
              element={user ? <Invoices /> : <Navigate to="/portal/login" />} 
            />
            <Route 
              path="/portal/tickets" 
              element={user ? <SupportTickets /> : <Navigate to="/portal/login" />} 
            />

            {/* Protected Admin console routes */}
            <Route 
              path="/admin" 
              element={user?.is_staff ? <AdminPortal /> : <Navigate to="/portal/login" />} 
            />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Global Footer info details */}
        <Footer />
        
      </div>
    </Router>
  );
}
