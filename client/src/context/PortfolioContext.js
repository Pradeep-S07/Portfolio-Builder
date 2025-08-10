import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const { user } = useAuth();

  const fetchPortfolio = useCallback(async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const response = await axios.get('/api/portfolio');
      setPortfolio(response.data.portfolio);
    } catch (error) {
      console.error('Fetch portfolio error:', error);
      toast.error('Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  const updatePortfolio = async (updates) => {
  try {
    // If role is being updated, automatically sync theme with role
    if (updates.role && !updates.theme) {
      updates.theme = updates.role;
    }
    
    const response = await axios.put('/api/portfolio', updates);
      setPortfolio(response.data.portfolio);
      toast.success('Portfolio updated successfully');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update portfolio';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const publishPortfolio = async () => {
    try {
      const response = await axios.post('/api/portfolio/publish');
      setPortfolio(prev => ({ ...prev, isPublished: true, publishedAt: new Date() }));
      toast.success('Portfolio published successfully!');
      return { success: true, portfolioUrl: response.data.portfolioUrl };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to publish portfolio';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const unpublishPortfolio = async () => {
    try {
      await axios.post('/api/portfolio/unpublish');
      setPortfolio(prev => ({ ...prev, isPublished: false, publishedAt: null }));
      toast.success('Portfolio unpublished successfully');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to unpublish portfolio';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const uploadImage = async (file, type = 'profile-picture') => {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await axios.post(`/api/upload/${type}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return { success: true, fileUrl: response.data.fileUrl };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to upload image';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const migratePortfolio = async () => {
    try {
      const response = await axios.post('/api/portfolio/migrate');
      setPortfolio(response.data.portfolio);
      toast.success('Portfolio migrated successfully');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to migrate portfolio';
      toast.error(message);
      return { success: false, error: message };
    }
  };



  const addSkill = async (skill) => {
    const updatedSkills = [...(portfolio.skills || []), skill];
    return await updatePortfolio({ skills: updatedSkills });
  };

  const updateSkill = async (index, skill) => {
    const updatedSkills = [...(portfolio.skills || [])];
    updatedSkills[index] = skill;
    return await updatePortfolio({ skills: updatedSkills });
  };

  const removeSkill = async (index) => {
    const updatedSkills = portfolio.skills.filter((_, i) => i !== index);
    return await updatePortfolio({ skills: updatedSkills });
  };

  const addExperience = async (experience) => {
    const updatedExperience = [...(portfolio.experience || []), experience];
    return await updatePortfolio({ experience: updatedExperience });
  };

  const updateExperience = async (index, experience) => {
    const updatedExperience = [...(portfolio.experience || [])];
    updatedExperience[index] = experience;
    return await updatePortfolio({ experience: updatedExperience });
  };

  const removeExperience = async (index) => {
    const updatedExperience = portfolio.experience.filter((_, i) => i !== index);
    return await updatePortfolio({ experience: updatedExperience });
  };

  const addEducation = async (education) => {
    const updatedEducation = [...(portfolio.education || []), education];
    return await updatePortfolio({ education: updatedEducation });
  };

  const updateEducation = async (index, education) => {
    const updatedEducation = [...(portfolio.education || [])];
    updatedEducation[index] = education;
    return await updatePortfolio({ education: updatedEducation });
  };

  const removeEducation = async (index) => {
    const updatedEducation = portfolio.education.filter((_, i) => i !== index);
    return await updatePortfolio({ education: updatedEducation });
  };

  const addProject = async (project) => {
    const updatedProjects = [...(portfolio.projects || []), project];
    return await updatePortfolio({ projects: updatedProjects });
  };

  const updateProject = async (index, project) => {
    const updatedProjects = [...(portfolio.projects || [])];
    updatedProjects[index] = project;
    return await updatePortfolio({ projects: updatedProjects });
  };

  const removeProject = async (index) => {
    const updatedProjects = portfolio.projects.filter((_, i) => i !== index);
    return await updatePortfolio({ projects: updatedProjects });
  };

  const addSocialLink = async (socialLink) => {
    const updatedSocialLinks = [...(portfolio.socialLinks || []), socialLink];
    return await updatePortfolio({ socialLinks: updatedSocialLinks });
  };

  const updateSocialLink = async (index, socialLink) => {
    const updatedSocialLinks = [...(portfolio.socialLinks || [])];
    updatedSocialLinks[index] = socialLink;
    return await updatePortfolio({ socialLinks: updatedSocialLinks });
  };

  const removeSocialLink = async (index) => {
    const updatedSocialLinks = portfolio.socialLinks.filter((_, i) => i !== index);
    return await updatePortfolio({ socialLinks: updatedSocialLinks });
  };

  const value = {
    portfolio,
    loading,
    previewMode,
    setPreviewMode,
    fetchPortfolio,
    updatePortfolio,
    publishPortfolio,
    unpublishPortfolio,
    uploadImage,
    migratePortfolio,
    addSkill,
    updateSkill,
    removeSkill,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addProject,
    updateProject,
    removeProject,
    addSocialLink,
    updateSocialLink,
    removeSocialLink,
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}; 