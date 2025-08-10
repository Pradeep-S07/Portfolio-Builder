import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiExternalLink, 
  FiEye, 
  FiHeart, 
  FiUsers, 
  FiTrendingUp,
  FiDribbble,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiGlobe
} from 'react-icons/fi';
import { useTheme } from './ThemeProvider';

const UIUXDesigner = ({ portfolio }) => {
  const { colors, typography, layout, features } = useTheme();

  const getSocialIcon = (platform) => {
    switch (platform) {
      case 'dribbble':
        return <FiDribbble className="w-5 h-5" />;
      case 'behance':
        return <FiExternalLink className="w-5 h-5" />;
      case 'linkedin':
        return <FiLinkedin className="w-5 h-5" />;
      case 'twitter':
        return <FiTwitter className="w-5 h-5" />;
      case 'email':
        return <FiMail className="w-5 h-5" />;
      case 'website':
        return <FiGlobe className="w-5 h-5" />;
      default:
        return <FiExternalLink className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        <div className="relative container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-purple-600 bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <FiEye className="w-5 h-5 text-purple-600" />
              <span className="text-purple-700 text-sm font-medium">UI/UX Designer</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              {portfolio.personalInfo?.fullName || portfolio.username}
            </h1>
            
            <p className="text-xl md:text-2xl text-purple-600 mb-8 max-w-3xl mx-auto">
              {portfolio.personalInfo?.title || 'Creating beautiful and intuitive user experiences'}
            </p>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {portfolio.personalInfo?.bio || 'Passionate about designing user-centered digital experiences that delight and inspire.'}
            </p>
          </motion.div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        {/* Skills Section */}
        {portfolio.skills && portfolio.skills.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Design Skills</h2>
              <p className="text-gray-600 text-lg">Tools and methodologies I use</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {portfolio.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100"
                >
                  <span className="text-gray-800 font-medium text-sm">{skill.name || skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Experience Section */}
        {portfolio.experience && portfolio.experience.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Experience</h2>
              <p className="text-gray-600 text-lg">My design journey</p>
            </div>
            
            <div className="space-y-8">
              {portfolio.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                      <p className="text-purple-600 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-gray-500 text-sm bg-purple-100 px-3 py-1 rounded-full">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Projects Section */}
        {portfolio.projects && portfolio.projects.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Portfolio</h2>
              <p className="text-gray-600 text-lg">Selected design projects</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolio.projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <FiHeart className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Education Section */}
        {portfolio.education && portfolio.education.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Education</h2>
              <p className="text-gray-600 text-lg">My academic background</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {portfolio.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-lg border border-purple-100"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <FiUsers className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
                      <p className="text-pink-600">{edu.institution}</p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm">{edu.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Contact Section */}
        {portfolio.socialLinks && portfolio.socialLinks.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Let's Connect</h2>
            <div className="flex justify-center space-x-6">
              {portfolio.socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100"
                >
                  {getSocialIcon(link.platform)}
                </motion.a>
              ))}
            </div>
          </motion.section>
        )}
      </main>
    </div>
  );
};

export default UIUXDesigner;
