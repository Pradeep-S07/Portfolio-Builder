import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiCheck, FiSettings, FiCode, FiDroplet, FiTrendingUp, FiUsers, FiShoppingBag, FiBriefcase, FiEye } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';

const ThemeSelector = ({ onClose, onThemeSelect }) => {
  const { portfolio, updatePortfolio } = usePortfolio();
  const [isLoading, setIsLoading] = useState(false);

  const roles = [
    {
      id: 'fullstack-developer',
      name: 'Full Stack Developer',
      description: 'Perfect for developers who build complete web applications from frontend to backend. Showcases technical skills, code samples, and project portfolios.',
      icon: <FiCode className="w-6 h-6" />,
      colors: {
        primary: '#1E40AF',
        secondary: '#3B82F6',
        accent: '#10B981',
        background: '#F8FAFC',
        text: '#1F2937'
      },
      features: ['Code Showcase', 'Technical Skills', 'Project Portfolio', 'GitHub Integration']
    },
    {
      id: 'uiux-designer',
      name: 'UI/UX Designer',
      description: 'Ideal for designers who create beautiful user experiences. Emphasizes design work, case studies, and creative portfolio pieces.',
      icon: <FiEye className="w-6 h-6" />,
      colors: {
        primary: '#8B5CF6',
        secondary: '#A855F7',
        accent: '#F59E0B',
        background: '#FAFAFA',
        text: '#1F2937'
      },
      features: ['Design Portfolio', 'Case Studies', 'Creative Work', 'Visual Appeal']
    },
    {
      id: 'digital-marketer',
      name: 'Digital Marketer',
      description: 'Perfect for marketing professionals who drive growth through digital channels. Highlights campaigns, analytics, and results-driven strategies.',
      icon: <FiTrendingUp className="w-6 h-6" />,
      colors: {
        primary: '#059669',
        secondary: '#10B981',
        accent: '#F59E0B',
        background: '#F0FDF4',
        text: '#1F2937'
      },
      features: ['Campaign Results', 'Analytics Focus', 'Growth Metrics', 'Strategy Showcase']
    },
    {
      id: 'startup-founder',
      name: 'Startup Founder',
      description: 'Great for entrepreneurs and startup leaders. Showcases vision, achievements, and leadership in building innovative businesses.',
      icon: <FiUsers className="w-6 h-6" />,
      colors: {
        primary: '#DC2626',
        secondary: '#EF4444',
        accent: '#F59E0B',
        background: '#FEF2F2',
        text: '#1F2937'
      },
      features: ['Leadership Focus', 'Vision Statement', 'Achievements', 'Innovation']
    },
    {
      id: 'business-consultant',
      name: 'Business Consultant',
      description: 'Ideal for consultants who provide strategic business solutions. Emphasizes expertise, case studies, and professional credibility.',
      icon: <FiBriefcase className="w-6 h-6" />,
      colors: {
        primary: '#4F46E5',
        secondary: '#6366F1',
        accent: '#06B6D4',
        background: '#F8FAFC',
        text: '#1F2937'
      },
      features: ['Expertise Showcase', 'Case Studies', 'Professional Credibility', 'Strategic Focus']
    },
    {
      id: 'ecommerce-owner',
      name: 'E-commerce Owner',
      description: 'Perfect for online business owners and entrepreneurs. Highlights business growth, product showcases, and customer success stories.',
      icon: <FiShoppingBag className="w-6 h-6" />,
      colors: {
        primary: '#0891B2',
        secondary: '#06B6D4',
        accent: '#3B82F6',
        background: '#F0FDFA',
        text: '#1F2937'
      },
      features: ['Business Growth', 'Product Showcase', 'Customer Success', 'Revenue Focus']
    }
  ];

  const handleRoleChange = async (roleId) => {
    setIsLoading(true);
    try {
      await updatePortfolio({ role: roleId });
      // Clear validation error when role is selected
      if (onThemeSelect) {
        onThemeSelect();
      }
      onClose();
    } catch (error) {
      console.error('Error updating role:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Select Your Professional Role</h2>
            <p className="text-gray-600 mt-1">Choose a role that best represents your professional identity</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => (
              <motion.div
                key={role.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoleChange(role.id)}
                className={`relative cursor-pointer bg-white rounded-lg border-2 p-6 transition-all duration-300 hover:shadow-lg ${
                  portfolio?.role === role.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                {/* Selected Indicator */}
                {portfolio?.role === role.id && (
                  <div className="absolute top-4 right-4 bg-primary-500 text-white rounded-full p-1">
                    <FiCheck className="w-4 h-4" />
                  </div>
                )}

                {/* Role Header */}
                <div className="flex items-center space-x-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: role.colors.primary }}
                  >
                    {role.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{role.name}</h3>
                    <p className="text-sm text-gray-600">Professional Role</p>
                  </div>
                </div>

                {/* Role Description */}
                <p className="text-sm text-gray-600 mb-4">{role.description}</p>
                
                {/* Role Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {role.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Color Palette */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Theme Colors:</h4>
                  <div className="flex space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border border-gray-200"
                      style={{ backgroundColor: role.colors.primary }}
                      title="Primary Color"
                    />
                    <div
                      className="w-8 h-8 rounded-full border border-gray-200"
                      style={{ backgroundColor: role.colors.secondary }}
                      title="Secondary Color"
                    />
                    <div
                      className="w-8 h-8 rounded-full border border-gray-200"
                      style={{ backgroundColor: role.colors.accent }}
                      title="Accent Color"
                    />
                  </div>
                </div>

                {/* Role Preview */}
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div 
                      className="w-16 h-16 mx-auto mb-2 rounded-lg flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: role.colors.primary }}
                    >
                      {role.name.charAt(0)}
                    </div>
                    <p className="text-sm text-gray-500">Role Preview</p>
                  </div>
                </div>

                {/* Loading Overlay */}
                {isLoading && portfolio?.role === role.id && (
                  <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Professional Tips */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Role Selection Tips</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Choose a role that aligns with your current professional identity</li>
              <li>• Consider your target audience and industry expectations</li>
              <li>• The theme will automatically adapt to showcase your role effectively</li>
              <li>• You can update your role anytime as your career evolves</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ThemeSelector; 