import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiX, FiPlus, FiTrash2, FiBookOpen, FiCalendar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';

// Custom Date Picker Component
const DatePicker = ({ value, onChange, placeholder, label, required = false, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(value ? new Date(value) : new Date());
  const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : null);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Close calendar when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.date-picker')) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const days = [];
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleDateSelect = (day) => {
    if (day) {
      const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      setSelectedDate(newDate);
      onChange(newDate.toISOString().split('T')[0]);
      setIsOpen(false);
    }
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return `${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  return (
    <div className="relative date-picker">
      {label && <label className="form-label">{label}</label>}
      <div className="relative">
        <input
          type="text"
          value={formatDate(selectedDate)}
          onChange={() => {}}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className="input cursor-pointer bg-white"
          placeholder={placeholder}
          readOnly
          required={required}
          disabled={disabled}
        />
        <FiCalendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
      </div>
      
      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl p-4 min-w-[280px] animate-in fade-in-0 zoom-in-95">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Previous month"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900">
                {months[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <div className="flex items-center justify-center space-x-2 mt-1">
                <button
                  type="button"
                  onClick={() => setCurrentDate(new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1))}
                  className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-100 transition-colors"
                >
                  {currentDate.getFullYear() - 1}
                </button>
                <span className="text-xs text-gray-400">|</span>
                <button
                  type="button"
                  onClick={() => setCurrentDate(new Date(currentDate.getFullYear() + 1, currentDate.getMonth(), 1))}
                  className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-100 transition-colors"
                >
                  {currentDate.getFullYear() + 1}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={goToNextMonth}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Next month"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Today Button */}
          <div className="flex justify-center mb-3">
            <button
              type="button"
              onClick={() => {
                const today = new Date();
                setCurrentDate(today);
                setSelectedDate(today);
                onChange(today.toISOString().split('T')[0]);
                setIsOpen(false);
              }}
              className="px-3 py-1 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors"
            >
              Today
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {getDaysInMonth(currentDate).map((day, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleDateSelect(day)}
                disabled={!day}
                className={`
                  p-2 text-sm rounded-lg transition-all duration-200 font-medium
                  ${!day ? 'invisible' : ''}
                  ${day && selectedDate && 
                    selectedDate.getDate() === day && 
                    selectedDate.getMonth() === currentDate.getMonth() && 
                    selectedDate.getFullYear() === currentDate.getFullYear()
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'hover:bg-gray-100 text-gray-700 hover:scale-105'
                  }
                `}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const EducationForm = ({ onClose }) => {
  const { portfolio, updatePortfolio } = usePortfolio();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm();
  const isCurrent = watch('current');

  const handleAddEducation = async (data) => {
    const newEducation = {
      degree: data.degree,
      institution: data.institution,
      startDate: data.startDate,
      endDate: data.current ? null : data.endDate,
      description: data.description,
      current: data.current || false
    };

    const updatedEducation = [...(portfolio?.education || []), newEducation];
    await updatePortfolio({ education: updatedEducation });
    reset();
    setShowAddForm(false);
  };

  const handleRemoveEducation = async (index) => {
    const updatedEducation = portfolio?.education?.filter((_, i) => i !== index) || [];
    await updatePortfolio({ education: updatedEducation });
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Validate dates
      if (!data.current && data.endDate && data.startDate) {
        const startDate = new Date(data.startDate);
        const endDate = new Date(data.endDate);
        if (endDate <= startDate) {
          alert('End date must be after start date');
          setIsLoading(false);
          return;
        }
      }
      
      await handleAddEducation(data);
    } catch (error) {
      console.error('Error adding education:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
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
          <h2 className="text-xl font-semibold text-gray-900">Education</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary flex items-center"
            >
              <FiPlus className="w-4 h-4 mr-2" />
              Add Education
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
            {/* Add Education Form */}
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-50 p-6 rounded-lg mb-6"
              >
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Education</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Degree</label>
                      <input
                        type="text"
                        {...register('degree', { required: 'Degree is required' })}
                        className="input"
                        placeholder="e.g., Bachelor of Science in Computer Science"
                      />
                      {errors.degree && (
                        <span className="text-red-500 text-sm">{errors.degree.message}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Institution</label>
                      <input
                        type="text"
                        {...register('institution', { required: 'Institution is required' })}
                        className="input"
                        placeholder="e.g., Stanford University"
                      />
                      {errors.institution && (
                        <span className="text-red-500 text-sm">{errors.institution.message}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Start Date</label>
                      <DatePicker
                        value={watch('startDate')}
                        onChange={(date) => setValue('startDate', date)}
                        placeholder="Select start date"
                        label=""
                        required
                      />
                      {errors.startDate && (
                        <span className="text-red-500 text-sm">{errors.startDate.message}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        End Date
                        {isCurrent && <span className="text-gray-500 text-sm ml-2">(Disabled - Currently studying)</span>}
                      </label>
                      <DatePicker
                        value={watch('endDate')}
                        onChange={(date) => setValue('endDate', date)}
                        placeholder={isCurrent ? "Currently studying" : "Select end date"}
                        label=""
                        disabled={isCurrent}
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <input
                      type="checkbox"
                      {...register('current')}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 w-4 h-4"
                    />
                    <label className="text-sm text-blue-800 font-medium">
                      I am currently studying here
                    </label>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description (Optional)</label>
                    <textarea
                      {...register('description')}
                      className="input"
                      rows="3"
                      placeholder="Describe your studies, achievements, or relevant coursework..."
                    />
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
                      {isLoading ? 'Adding...' : 'Add Education'}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Existing Education */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Your Education</h3>
              {portfolio?.education && portfolio.education.length > 0 ? (
                <div className="space-y-4">
                  {portfolio.education.map((edu, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <FiBookOpen className="w-5 h-5 text-secondary-600" />
                            <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                          </div>
                          <p className="text-gray-600 mb-1">{edu.institution}</p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                            <FiCalendar className="w-4 h-4" />
                            <span>
                              {formatDisplayDate(edu.startDate)} - {edu.endDate ? formatDisplayDate(edu.endDate) : 'Present'}
                            </span>
                          </div>
                          {edu.description && (
                            <p className="text-gray-700">{edu.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => handleRemoveEducation(index)}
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
                  <FiBookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No education added yet. Add your first education above!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default EducationForm; 