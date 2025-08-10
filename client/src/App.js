import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PortfolioView from './pages/PortfolioView';
import PrivateRoute from './components/auth/PrivateRoute';

function App() {

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Portfolio Builder - Create Your Professional Portfolio</title>
        <meta name="description" content="Build and customize your professional portfolio website with our easy-to-use platform. No coding required!" />
        <meta name="keywords" content="portfolio, website builder, developer portfolio, designer portfolio, freelancer" />
        <meta name="author" content="Portfolio Builder" />
        <meta property="og:title" content="Portfolio Builder" />
        <meta property="og:description" content="Create your professional portfolio website with ease" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <link rel="icon" href="/favicon.ico" />
      </Helmet>

      <Navbar />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/:username" element={<PortfolioView />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App; 