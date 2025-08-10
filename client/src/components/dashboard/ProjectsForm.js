import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiX, FiPlus, FiTrash2, FiCode, FiExternalLink, FiUpload } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';

const ProjectsForm = ({ onClose }) => {
  const { portfolio, updatePortfolio, uploadImage } = usePortfolio();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const handleAddProject = async (data) => {
    const newProject = {
      title: data.title,
      description: data.description,
      technologies: data.technologies ? data.technologies.split(',').map(tech => tech.trim()) : [],
      liveUrl: data.liveUrl || null,
      githubUrl: data.githubUrl || null,
      image: data.image || null
    };

    const updatedProjects = [...(portfolio?.projects || []), newProject];
    await updatePortfolio({ projects: updatedProjects });
    reset();
    setShowAddForm(false);
  };

  const handleRemoveProject = async (index) => {
    const updatedProjects = portfolio?.projects?.filter((_, i) => i !== index) || [];
    await updatePortfolio({ projects: updatedProjects });
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const imageUrl = await uploadImage(file, 'project-image');
      // Update the form with the image URL
      const form = document.querySelector('form');
      if (form) {
        const imageInput = form.querySelector('input[name="image"]');
        if (imageInput) {
          imageInput.value = imageUrl;
        }
      }
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setUploadingImage(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await handleAddProject(data);
    } catch (error) {
      console.error('Error adding project:', error);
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
        className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Projects</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary flex items-center"
            >
              <FiPlus className="w-4 h-4 mr-2" />
              Add Project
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
            {/* Add Project Form */}
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-50 p-6 rounded-lg mb-6"
              >
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Project</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="form-group">
                    <label className="form-label">Project Title</label>
                    <input
                      type="text"
                      {...register('title', { required: 'Project title is required' })}
                      className="input"
                      placeholder="e.g., E-commerce Website"
                    />
                    {errors.title && (
                      <span className="text-red-500 text-sm">{errors.title.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      {...register('description', { required: 'Description is required' })}
                      className="input"
                      rows="4"
                      placeholder="Describe your project, features, and what you learned..."
                    />
                    {errors.description && (
                      <span className="text-red-500 text-sm">{errors.description.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Technologies (comma-separated)</label>
                    <input
                      type="text"
                      {...register('technologies')}
                      className="input"
                      placeholder="e.g., React, Node.js, MongoDB"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Live URL (Optional)</label>
                      <input
                        type="url"
                        {...register('liveUrl')}
                        className="input"
                        placeholder="https://yourproject.com"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">GitHub URL (Optional)</label>
                      <input
                        type="url"
                        {...register('githubUrl')}
                        className="input"
                        placeholder="https://github.com/username/project"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Image (Optional)</label>
                    <div className="flex items-center space-x-4">
                      <input
                        type="text"
                        {...register('image')}
                        className="input flex-1"
                        placeholder="Image URL or upload below"
                      />
                      <label className="btn-secondary flex items-center cursor-pointer">
                        <FiUpload className="w-4 h-4 mr-2" />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          disabled={uploadingImage}
                        />
                      </label>
                    </div>
                    {uploadingImage && (
                      <p className="text-sm text-gray-500 mt-2">Uploading image...</p>
                    )}
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Adding...' : 'Add Project'}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Existing Projects */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Your Projects</h3>
              {portfolio?.projects && portfolio.projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {portfolio.projects.map((project, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <FiCode className="w-5 h-5 text-primary-600" />
                          <h4 className="font-semibold text-gray-900">{project.title}</h4>
                        </div>
                        <button
                          onClick={() => handleRemoveProject(index)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-32 object-cover rounded mb-3"
                        />
                      )}
                      
                      <p className="text-gray-700 text-sm mb-3">{project.description}</p>
                      
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex space-x-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700 text-sm flex items-center"
                          >
                            <FiExternalLink className="w-4 h-4 mr-1" />
                            Live Demo
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-gray-700 text-sm flex items-center"
                          >
                            <FiCode className="w-4 h-4 mr-1" />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FiCode className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No projects added yet. Add your first project above!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectsForm; 