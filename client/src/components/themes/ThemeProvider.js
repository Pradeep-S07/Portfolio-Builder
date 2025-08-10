import React, { createContext, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children, portfolio }) => {
  // Get theme from portfolio role, fallback to theme field, then default to fullstack-developer
  const theme = portfolio?.role || portfolio?.theme || 'fullstack-developer';
  const themeConfigs = {
    'fullstack-developer': {
      colors: {
        primary: '#2563EB',
        secondary: '#1E40AF',
        accent: '#10B981',
        background: '#F8FAFC',
        text: '#1F2937',
        card: '#FFFFFF',
        border: '#E5E7EB'
      },
      typography: {
        heading: 'font-mono font-bold',
        body: 'font-mono',
        code: 'font-mono text-sm bg-gray-100 px-2 py-1 rounded'
      },
      layout: {
        header: 'bg-gradient-to-r from-blue-600 to-blue-800',
        section: 'mb-12',
        card: 'bg-white border border-gray-200 rounded-lg shadow-sm'
      },
      features: {
        showTechStack: true,
        showCodeSamples: true,
        showGitHubStats: true,
        showProjectMetrics: true
      }
    },
    'uiux-designer': {
      colors: {
        primary: '#8B5CF6',
        secondary: '#A855F7',
        accent: '#F59E0B',
        background: '#FAFAFA',
        text: '#1F2937',
        card: '#FFFFFF',
        border: '#E5E7EB'
      },
      typography: {
        heading: 'font-sans font-bold',
        body: 'font-sans',
        code: 'font-sans text-sm bg-purple-50 px-2 py-1 rounded'
      },
      layout: {
        header: 'bg-gradient-to-r from-purple-600 to-purple-800',
        section: 'mb-12',
        card: 'bg-white border border-gray-200 rounded-lg shadow-sm'
      },
      features: {
        showDesignProcess: true,
        showCaseStudies: true,
        showVisualWork: true,
        showUserResearch: true
      }
    },
    'digital-marketer': {
      colors: {
        primary: '#059669',
        secondary: '#047857',
        accent: '#DC2626',
        background: '#F0FDF4',
        text: '#1F2937',
        card: '#FFFFFF',
        border: '#E5E7EB'
      },
      typography: {
        heading: 'font-sans font-bold',
        body: 'font-sans',
        code: 'font-sans text-sm bg-green-50 px-2 py-1 rounded'
      },
      layout: {
        header: 'bg-gradient-to-r from-green-600 to-green-800',
        section: 'mb-12',
        card: 'bg-white border border-gray-200 rounded-lg shadow-sm'
      },
      features: {
        showAnalytics: true,
        showROIMetrics: true,
        showCampaignResults: true,
        showClientTestimonials: true
      }
    },
    'startup-founder': {
      colors: {
        primary: '#1F2937',
        secondary: '#374151',
        accent: '#DC2626',
        background: '#FFFFFF',
        text: '#1F2937',
        card: '#F9FAFB',
        border: '#E5E7EB'
      },
      typography: {
        heading: 'font-sans font-bold',
        body: 'font-sans',
        code: 'font-sans text-sm bg-gray-50 px-2 py-1 rounded'
      },
      layout: {
        header: 'bg-gradient-to-r from-gray-800 to-gray-900',
        section: 'mb-12',
        card: 'bg-gray-50 border border-gray-200 rounded-lg shadow-sm'
      },
      features: {
        showCompanyVision: true,
        showAchievementTimeline: true,
        showTeamLeadership: true,
        showBusinessMetrics: true
      }
    },
    'business-consultant': {
      colors: {
        primary: '#1E40AF',
        secondary: '#1F2937',
        accent: '#059669',
        background: '#F8FAFC',
        text: '#1F2937',
        card: '#FFFFFF',
        border: '#E5E7EB'
      },
      typography: {
        heading: 'font-serif font-bold',
        body: 'font-serif',
        code: 'font-serif text-sm bg-blue-50 px-2 py-1 rounded'
      },
      layout: {
        header: 'bg-gradient-to-r from-blue-700 to-blue-900',
        section: 'mb-12',
        card: 'bg-white border border-gray-200 rounded-lg shadow-sm'
      },
      features: {
        showExpertiseAreas: true,
        showCaseStudies: true,
        showClientTestimonials: true,
        showConsultingServices: true
      }
    },
    'ecommerce-owner': {
      colors: {
        primary: '#DC2626',
        secondary: '#B91C1C',
        accent: '#F59E0B',
        background: '#FEF2F2',
        text: '#1F2937',
        card: '#FFFFFF',
        border: '#E5E7EB'
      },
      typography: {
        heading: 'font-sans font-bold',
        body: 'font-sans',
        code: 'font-sans text-sm bg-red-50 px-2 py-1 rounded'
      },
      layout: {
        header: 'bg-gradient-to-r from-red-600 to-red-800',
        section: 'mb-12',
        card: 'bg-white border border-gray-200 rounded-lg shadow-sm'
      },
      features: {
        showProductShowcase: true,
        showBusinessGrowth: true,
        showSalesMetrics: true,
        showCustomerReviews: true
      }
    }
  };

  const currentTheme = themeConfigs[theme] || themeConfigs['fullstack-developer'];

  const value = {
    theme,
    config: currentTheme,
    colors: currentTheme.colors,
    typography: currentTheme.typography,
    layout: currentTheme.layout,
    features: currentTheme.features
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}; 