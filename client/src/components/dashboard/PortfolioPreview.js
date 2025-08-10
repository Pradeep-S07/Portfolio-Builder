import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload, FiShare2 } from 'react-icons/fi';
import { getSocialLabel } from '../../utils/socialIcons';

const PortfolioPreview = ({ portfolio, onClose }) => {
  if (!portfolio) return null;

  const handleDownloadPDF = () => {
    // TODO: Implement PDF download functionality
    console.log('PDF download functionality to be implemented');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${portfolio.personalInfo?.firstName} ${portfolio.personalInfo?.lastName}'s Portfolio`,
        url: `${window.location.origin}/${portfolio.username}`,
      });
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/${portfolio.username}`);
    }
  };

  return (
    <AnimatePresence>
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
          className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <h2 className="text-xl font-semibold text-gray-900">Portfolio Preview</h2>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDownloadPDF}
                className="btn btn-secondary flex items-center space-x-2"
              >
                <FiDownload className="w-4 h-4" />
                <span>PDF</span>
              </button>
              <button
                onClick={handleShare}
                className="btn btn-secondary flex items-center space-x-2"
              >
                <FiShare2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
            <div className="p-6">
              {/* Hero Section */}
              <div className="text-center mb-8">
                {portfolio.personalInfo?.profilePicture && (
                  <img
                    src={portfolio.personalInfo.profilePicture}
                    alt="Profile"
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                )}
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {portfolio.personalInfo?.firstName} {portfolio.personalInfo?.lastName}
                </h1>
                <p className="text-xl text-gray-600 mb-4">{portfolio.personalInfo?.title}</p>
                <p className="text-gray-700 max-w-2xl mx-auto">{portfolio.personalInfo?.bio}</p>
              </div>

              {/* Skills Section */}
              {portfolio.skills && portfolio.skills.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {portfolio.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Experience Section */}
              {portfolio.experience && portfolio.experience.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Experience</h2>
                  <div className="space-y-4">
                    {portfolio.experience.map((exp, index) => (
                      <div key={index} className="border-l-4 border-primary-500 pl-4">
                        <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                        <p className="text-gray-600">{exp.company}</p>
                        <p className="text-sm text-gray-500">
                          {exp.startDate} - {exp.endDate || 'Present'}
                        </p>
                        <p className="text-gray-700 mt-2">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education Section */}
              {portfolio.education && portfolio.education.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Education</h2>
                  <div className="space-y-4">
                    {portfolio.education.map((edu, index) => (
                      <div key={index} className="border-l-4 border-secondary-500 pl-4">
                        <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                        <p className="text-gray-600">{edu.institution}</p>
                        <p className="text-sm text-gray-500">
                          {edu.startDate} - {edu.endDate || 'Present'}
                        </p>
                        {edu.description && (
                          <p className="text-gray-700 mt-2">{edu.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects Section */}
              {portfolio.projects && portfolio.projects.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Projects</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {portfolio.projects.map((project, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        {project.image && (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-32 object-cover rounded mb-3"
                          />
                        )}
                        <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>
                        <p className="text-gray-700 text-sm mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies?.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Section */}
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Get In Touch</h2>
                <p className="text-gray-700 mb-4">{portfolio.personalInfo?.email}</p>
                {portfolio.socialLinks && portfolio.socialLinks.length > 0 && (
                  <div className="flex justify-center space-x-4">
                    {portfolio.socialLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-primary-600 transition-colors"
                      >
                        {getSocialLabel(link.platform)}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PortfolioPreview; 