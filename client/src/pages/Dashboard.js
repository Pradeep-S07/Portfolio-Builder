import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiEye, 
  FiGlobe, 
  FiSettings, 
  FiPlus,
  FiUser,
  FiBriefcase,
  FiBookOpen,
  FiCode,
  FiLink,
  FiBarChart
} from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';
import PersonalInfoForm from '../components/dashboard/PersonalInfoForm';
import SkillsForm from '../components/dashboard/SkillsForm';
import ExperienceForm from '../components/dashboard/ExperienceForm';
import EducationForm from '../components/dashboard/EducationForm';
import ProjectsForm from '../components/dashboard/ProjectsForm';
import SocialLinksForm from '../components/dashboard/SocialLinksForm';
import ThemeSelector from '../components/dashboard/ThemeSelector';
import PortfolioPreview from '../components/dashboard/PortfolioPreview';

const Dashboard = () => {
  const { portfolio, loading, publishPortfolio, unpublishPortfolio, migratePortfolio } = usePortfolio();
  const [activeTab, setActiveTab] = useState('overview');
  const [showPreview, setShowPreview] = useState(false);
  const [showForm, setShowForm] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FiBarChart /> },
    { id: 'personal', label: 'Personal Info', icon: <FiUser /> },
    { id: 'skills', label: 'Skills', icon: <FiCode /> },
    { id: 'experience', label: 'Experience', icon: <FiBriefcase /> },
    { id: 'education', label: 'Education', icon: <FiBookOpen /> },
    { id: 'projects', label: 'Projects', icon: <FiCode /> },
    { id: 'social', label: 'Social Links', icon: <FiLink /> },
            { id: 'theme', label: 'Professional Role', icon: <FiSettings /> }
  ];

  const handlePublish = async () => {
    // Clear previous validation errors
    setValidationErrors({});
    
    // Validate required fields before publishing
    const errors = {};
    
    console.log('Publishing portfolio:', portfolio);
    console.log('Role:', portfolio?.role);
    console.log('Personal info:', portfolio?.personalInfo);
    
    if (!portfolio?.role) {
      errors.role = 'Please select a professional role';
    }
    
    if (!portfolio?.personalInfo?.firstName || !portfolio?.personalInfo?.lastName) {
      errors.personalInfo = 'Please complete your personal information';
    }
    
    if (Object.keys(errors).length > 0) {
      console.log('Validation errors:', errors);
      setValidationErrors(errors);
      return;
    }
    
    console.log('No validation errors, proceeding with publish...');
    
    if (portfolio?.isPublished) {
      await unpublishPortfolio();
    } else {
      await publishPortfolio();
    }
  };

  const handleFixRole = async () => {
    try {
      await migratePortfolio();
      // Clear the role validation error after migration
      clearValidationError('role');
    } catch (error) {
      console.error('Failed to fix role:', error);
    }
  };

  const clearValidationError = (field) => {
    setValidationErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  // Clear validation errors when portfolio data changes
  useEffect(() => {
    if (portfolio?.role && validationErrors.role) {
      clearValidationError('role');
    }
    if (portfolio?.personalInfo?.firstName && portfolio?.personalInfo?.lastName && validationErrors.personalInfo) {
      clearValidationError('personalInfo');
    }
  }, [portfolio]);

  const getFormComponent = () => {
    switch (showForm) {
      case 'personal':
        return <PersonalInfoForm onClose={() => {
          setShowForm(null);
          if (validationErrors.personalInfo) {
            clearValidationError('personalInfo');
          }
        }} />;
      case 'skills':
        return <SkillsForm onClose={() => setShowForm(null)} />;
      case 'experience':
        return <ExperienceForm onClose={() => setShowForm(null)} />;
      case 'education':
        return <EducationForm onClose={() => setShowForm(null)} />;
      case 'projects':
        return <ProjectsForm onClose={() => setShowForm(null)} />;
      case 'social':
        return <SocialLinksForm onClose={() => setShowForm(null)} />;
      case 'theme':
        return <ThemeSelector onClose={() => setShowForm(null)} onThemeSelect={() => clearValidationError('role')} />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Manage your portfolio</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowPreview(true)}
                className="btn-secondary flex items-center"
              >
                <FiEye className="w-4 h-4 mr-2" />
                Preview
              </button>
              
              <button
                onClick={handlePublish}
                className={`btn flex items-center ${
                  portfolio?.isPublished 
                    ? 'btn-danger' 
                    : 'btn-success'
                }`}
              >
                <FiGlobe className="w-4 h-4 mr-2" />
                {portfolio?.isPublished ? 'Unpublish' : 'Publish'}
              </button>
              

            </div>
            
            {/* Validation Errors */}
            {Object.keys(validationErrors).length > 0 && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">
                      Please fix the following issues:
                    </h3>
                    <div className="mt-2 text-sm text-red-700">
                      <ul className="list-disc pl-5 space-y-1">
                        {validationErrors.role && (
                          <li className="flex items-center justify-between">
                            <span>{validationErrors.role}</span>
                            <button
                              onClick={handleFixRole}
                              className="ml-2 px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                            >
                              Fix Role
                            </button>
                          </li>
                        )}
                        {validationErrors.personalInfo && (
                          <li>{validationErrors.personalInfo}</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Navigation</h3>
              </div>
              <div className="card-body p-0">
                <nav className="space-y-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        // Clear validation errors when switching tabs
                        if (tab.id === 'theme' && validationErrors.role) {
                          clearValidationError('role');
                        }
                        if (tab.id === 'personal' && validationErrors.personalInfo) {
                          clearValidationError('personalInfo');
                        }
                      }}
                      className={`w-full flex items-center px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="mr-3">{tab.icon}</span>
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Portfolio Status */}
                  <div className="card">
                    <div className="card-body">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Status</p>
                          <p className={`text-lg font-semibold ${
                            portfolio?.isPublished ? 'text-green-600' : 'text-yellow-600'
                          }`}>
                            {portfolio?.isPublished ? 'Published' : 'Draft'}
                          </p>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${
                          portfolio?.isPublished ? 'bg-green-500' : 'bg-yellow-500'
                        }`}></div>
                      </div>
                    </div>
                  </div>



                  {/* Portfolio URL */}
                  <div className="card">
                    <div className="card-body">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Portfolio URL</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {portfolio?.username ? `${window.location.origin}/${portfolio.username}` : 'Not set'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Views */}
                  <div className="card">
                    <div className="card-body">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Views</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {portfolio?.analytics?.views || 0}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <button
                      onClick={() => {
                        setShowForm('personal');
                        if (validationErrors.personalInfo) {
                          clearValidationError('personalInfo');
                        }
                      }}
                      className="card p-4 hover:shadow-md transition-shadow duration-200 text-left"
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mr-3">
                          <FiUser className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Personal Info</p>
                          <p className="text-sm text-gray-600">Update your details</p>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => setShowForm('projects')}
                      className="card p-4 hover:shadow-md transition-shadow duration-200 text-left"
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mr-3">
                          <FiCode className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Projects</p>
                          <p className="text-sm text-gray-600">Manage your projects</p>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setShowForm('theme');
                        if (validationErrors.role) {
                          clearValidationError('role');
                        }
                      }}
                      className="card p-4 hover:shadow-md transition-shadow duration-200 text-left"
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mr-3">
                          <FiSettings className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Theme</p>
                          <p className="text-sm text-gray-600">Customize appearance</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="card">
                    <div className="card-body">
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                          <p className="text-sm text-gray-600">
                            Portfolio {portfolio?.isPublished ? 'published' : 'updated'} on{' '}
                            {portfolio?.updatedAt ? new Date(portfolio.updatedAt).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        {portfolio?.analytics?.lastViewed && (
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                            <p className="text-sm text-gray-600">
                              Last viewed on {new Date(portfolio.analytics.lastViewed).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Other tabs content would go here */}
            {activeTab !== 'overview' && (
              <div className="card">
                <div className="card-body">
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      {tabs.find(tab => tab.id === activeTab)?.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {tabs.find(tab => tab.id === activeTab)?.label}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Manage your {tabs.find(tab => tab.id === activeTab)?.label.toLowerCase()}
                    </p>
                    <button
                      onClick={() => {
                        setShowForm(activeTab);
                        if (activeTab === 'theme' && validationErrors.role) {
                          clearValidationError('role');
                        }
                        if (activeTab === 'personal' && validationErrors.personalInfo) {
                          clearValidationError('personalInfo');
                        }
                      }}
                      className="btn-primary flex items-center mx-auto"
                    >
                      <FiPlus className="w-4 h-4 mr-2" />
                      Add {tabs.find(tab => tab.id === activeTab)?.label}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            {getFormComponent()}
          </div>
        </div>
      )}

      {showPreview && (
        <PortfolioPreview 
          portfolio={portfolio} 
          onClose={() => setShowPreview(false)} 
        />
      )}
    </div>
  );
};

export default Dashboard; 