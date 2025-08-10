import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiExternalLink, 
  FiCode, 
  FiDatabase, 
  FiServer, 
  FiMonitor,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiGlobe
} from 'react-icons/fi';
import { useTheme } from './ThemeProvider';

const FullStackDeveloper = ({ portfolio }) => {
  const { colors, typography, layout, features } = useTheme();

  const getSocialIcon = (platform) => {
    switch (platform) {
      case 'github':
        return <FiGithub className="w-5 h-5" />;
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-600 bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <FiCode className="w-5 h-5 text-blue-400" />
              <span className="text-blue-300 text-sm font-medium">Full Stack Developer</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {portfolio.personalInfo?.fullName || portfolio.username}
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-200 mb-8 max-w-3xl mx-auto">
              {portfolio.personalInfo?.title || 'Building digital experiences from frontend to backend'}
            </p>
            
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {portfolio.personalInfo?.bio || 'Passionate about creating scalable web applications and solving complex technical challenges.'}
            </p>
          </motion.div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-green-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-purple-400 rounded-full animate-bounce"></div>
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
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Skills</h2>
              <p className="text-gray-400 text-lg">Technologies and tools I work with</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {portfolio.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-slate-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 text-center border border-slate-700 hover:border-blue-500 transition-all duration-300"
                >
                  <span className="text-white font-medium text-sm">{skill.name || skill}</span>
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
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
              <p className="text-gray-400 text-lg">My professional journey</p>
            </div>
            
            <div className="space-y-8">
              {portfolio.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-slate-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                      <p className="text-blue-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-gray-400 text-sm bg-slate-700 px-3 py-1 rounded-full">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{exp.description}</p>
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
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projects</h2>
              <p className="text-gray-400 text-lg">Some of my recent work</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolio.projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-slate-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <FiCode className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-slate-700 text-blue-300 text-xs rounded-full border border-slate-600"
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
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education</h2>
              <p className="text-gray-400 text-lg">My academic background</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {portfolio.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-slate-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6 border border-slate-700"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                      <FiServer className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                      <p className="text-green-400">{edu.institution}</p>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">{edu.year}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Let's Connect</h2>
            <div className="flex justify-center space-x-6">
              {portfolio.socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-slate-800 bg-opacity-50 backdrop-blur-sm rounded-lg flex items-center justify-center border border-slate-700 hover:border-blue-500 transition-all duration-300"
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

export default FullStackDeveloper;
