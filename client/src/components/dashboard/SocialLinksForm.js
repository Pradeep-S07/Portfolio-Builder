import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiX, FiPlus, FiTrash2, FiLink } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import { SOCIAL_PLATFORMS, getSocialLabel } from '../../utils/socialIcons';

const SocialLinksForm = ({ onClose }) => {
  const { portfolio, updatePortfolio } = usePortfolio();
  const [isLoading, setIsLoading] = useState(false);
  const [newLink, setNewLink] = useState({ platform: '', url: '' });

  const { handleSubmit } = useForm();

  const handleAddLink = () => {
    if (!newLink.platform.trim() || !newLink.url.trim()) return;

    const updatedLinks = [...(portfolio?.socialLinks || []), newLink];
    updatePortfolio({ socialLinks: updatedLinks });
    setNewLink({ platform: '', url: '' });
  };

  const handleRemoveLink = (index) => {
    const updatedLinks = portfolio?.socialLinks?.filter((_, i) => i !== index) || [];
    updatePortfolio({ socialLinks: updatedLinks });
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Social links are already updated through individual actions
      onClose();
    } catch (error) {
      console.error('Error updating social links:', error);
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
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Social Links</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            {/* Add New Social Link */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Social Link</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <select
                    value={newLink.platform}
                    onChange={(e) => setNewLink({ ...newLink, platform: e.target.value })}
                    className="input"
                  >
                    <option value="">Select Platform</option>
                    {SOCIAL_PLATFORMS.map(platform => (
                      <option key={platform.value} value={platform.value}>
                        {platform.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-1">
                  <input
                    type="url"
                    value={newLink.url}
                    onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                    className="input"
                    placeholder="https://..."
                  />
                </div>
                <div className="md:col-span-1">
                  <button
                    type="button"
                    onClick={handleAddLink}
                    className="btn-primary w-full flex items-center justify-center"
                  >
                    <FiPlus className="w-4 h-4 mr-2" />
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Existing Social Links */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Your Social Links</h3>
              {portfolio?.socialLinks && portfolio.socialLinks.length > 0 ? (
                <div className="space-y-3">
                  {portfolio.socialLinks.map((link, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <FiLink className="w-5 h-5 text-primary-600 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {getSocialLabel(link.platform)}
                        </p>
                        <p className="text-sm text-gray-600 truncate">{link.url}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700 text-sm"
                        >
                          Visit
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRemoveLink(index)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FiLink className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No social links added yet. Add your first social link above!</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SocialLinksForm; 