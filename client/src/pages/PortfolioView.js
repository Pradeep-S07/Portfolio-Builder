import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import axios from 'axios';
import { ThemeProvider } from '../components/themes/ThemeProvider';
import FullStackDeveloper from '../components/themes/FullStackDeveloper';
import UIUXDesigner from '../components/themes/UIUXDesigner';
import DigitalMarketer from '../components/themes/DigitalMarketer';
import StartupFounder from '../components/themes/StartupFounder';
import BusinessConsultant from '../components/themes/BusinessConsultant';
import EcommerceOwner from '../components/themes/EcommerceOwner';

const PortfolioView = () => {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/portfolio/${username}`);
        setPortfolio(response.data.portfolio);
      } catch (error) {
        setError(error.response?.data?.message || 'Portfolio not found');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Portfolio Not Found</h1>
          <p className="text-gray-600">The portfolio you're looking for doesn't exist or is not published.</p>
        </div>
      </div>
    );
  }

  // Get the role from portfolio, fallback to theme, then default to fullstack-developer
  const role = portfolio.role || portfolio.theme || 'fullstack-developer';

  // Render the appropriate theme component based on role
  const renderThemeComponent = () => {
    switch (role) {
      case 'fullstack-developer':
        return <FullStackDeveloper portfolio={portfolio} />;
      case 'uiux-designer':
        return <UIUXDesigner portfolio={portfolio} />;
      case 'digital-marketer':
        return <DigitalMarketer portfolio={portfolio} />;
      case 'startup-founder':
        return <StartupFounder portfolio={portfolio} />;
      case 'business-consultant':
        return <BusinessConsultant portfolio={portfolio} />;
      case 'ecommerce-owner':
        return <EcommerceOwner portfolio={portfolio} />;
      default:
        return <FullStackDeveloper portfolio={portfolio} />;
    }
  };

  return (
    <ThemeProvider portfolio={portfolio}>
      <Helmet>
        <title>{portfolio.personalInfo?.fullName || portfolio.username} - Portfolio</title>
        <meta name="description" content={portfolio.personalInfo?.bio || `${portfolio.personalInfo?.fullName}'s professional portfolio`} />
      </Helmet>
      {renderThemeComponent()}
    </ThemeProvider>
  );
};

export default PortfolioView; 