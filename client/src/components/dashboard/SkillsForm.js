import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiX, FiPlus, FiTrash2, FiCode } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';

const SkillsForm = ({ onClose }) => {
  const { portfolio, updatePortfolio } = usePortfolio();
  const [isLoading, setIsLoading] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Intermediate', category: 'Programming' });

  const { handleSubmit } = useForm();

  const skillLevels = [
    { value: 'Beginner', label: 'Beginner' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' },
    { value: 'Expert', label: 'Expert' }
  ];

  const skillCategories = [
    { value: 'Programming', label: 'Programming' },
    { value: 'Design', label: 'Design' },
    { value: 'Framework', label: 'Framework' },
    { value: 'Tool', label: 'Tool' },
    { value: 'Language', label: 'Language' },
    { value: 'Other', label: 'Other' }
  ];

  const handleAddSkill = async () => {
    if (!newSkill.name.trim()) return;

    console.log('Adding skill:', newSkill);
    console.log('Current portfolio skills:', portfolio?.skills);

    try {
      setIsLoading(true);
      const result = await updatePortfolio({ skills: [...(portfolio?.skills || []), newSkill] });
      console.log('Update result:', result);
      if (result.success) {
        setNewSkill({ name: '', level: 'Intermediate', category: 'Programming' });
        console.log('Skill added successfully');
      }
    } catch (error) {
      console.error('Error adding skill:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveSkill = async (index) => {
    try {
      setIsLoading(true);
      const updatedSkills = portfolio?.skills?.filter((_, i) => i !== index) || [];
      await updatePortfolio({ skills: updatedSkills });
    } catch (error) {
      console.error('Error removing skill:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateSkillLevel = async (index, level) => {
    try {
      setIsLoading(true);
      const updatedSkills = [...(portfolio?.skills || [])];
      updatedSkills[index] = { ...updatedSkills[index], level: level };
      await updatePortfolio({ skills: updatedSkills });
    } catch (error) {
      console.error('Error updating skill level:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Skills are already updated through individual actions
      onClose();
    } catch (error) {
      console.error('Error updating skills:', error);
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
          <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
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
            {/* Add New Skill */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Skill</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <input
                    type="text"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                    className="input"
                    placeholder="e.g., JavaScript, React, UI/UX Design"
                  />
                </div>
                <div>
                  <select
                    value={newSkill.level}
                    onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                    className="input"
                  >
                    {skillLevels.map(level => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={newSkill.category}
                    onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                    className="input"
                  >
                    {skillCategories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="btn-primary flex items-center"
                >
                  <FiPlus className="w-4 h-4 mr-2" />
                  Add Skill
                </button>
              </div>
            </div>

            {/* Existing Skills */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Your Skills</h3>
              {portfolio?.skills && portfolio.skills.length > 0 ? (
                <div className="space-y-3">
                  {portfolio.skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <FiCode className="w-5 h-5 text-primary-600 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{skill.name}</p>
                        <p className="text-sm text-gray-500">{skill.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={skill.level}
                          onChange={(e) => handleUpdateSkillLevel(index, e.target.value)}
                          className="input w-32"
                        >
                          {skillLevels.map(level => (
                            <option key={level.value} value={level.value}>
                              {level.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(index)}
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
                  <FiCode className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No skills added yet. Add your first skill above!</p>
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

export default SkillsForm; 