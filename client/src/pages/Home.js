import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiEdit, 
  FiTablet, 
  FiZap, 
  FiGlobe, 
  FiUsers,
  FiCheckCircle,
  FiArrowRight
} from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      icon: <FiCode className="w-6 h-6" />,
      title: 'No Coding Required',
      description: 'Build your portfolio without writing a single line of code. Our intuitive interface makes it easy for everyone.'
    },
    {
      icon: <FiEdit className="w-6 h-6" />,
      title: 'Multiple Themes',
      description: 'Choose from beautiful, professionally designed themes that showcase your work in the best light.'
    },
    {
      icon: <FiTablet className="w-6 h-6" />,
      title: 'Fully Responsive',
      description: 'Your portfolio looks great on all devices - desktop, tablet, and mobile.'
    },
    {
      icon: <FiZap className="w-6 h-6" />,
      title: 'Lightning Fast',
      description: 'Optimized for speed and performance. Your portfolio loads quickly and provides a smooth experience.'
    },
    {
      icon: <FiGlobe className="w-6 h-6" />,
      title: 'One-Click Publish',
      description: 'Publish your portfolio instantly with a single click and get a shareable link.'
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: 'Professional Network',
      description: 'Connect with other professionals and showcase your work to potential clients and employers.'
    }
  ];

  const benefits = [
    'Custom domain support',
    'SEO optimized',
    'Analytics dashboard',
    'PDF resume download',
    'Dark/light mode',
    'Social media integration',
    'Contact forms',
    'Project galleries'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Create Your Professional
              <span className="text-gradient block">Portfolio Website</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Build stunning portfolio websites without writing any code. 
              Perfect for developers, designers, and freelancers who want to showcase their work professionally.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link 
                to="/register" 
                className="btn-primary text-lg px-8 py-3"
              >
                Get Started Free
              </Link>
              <Link 
                to="/login" 
                className="btn-secondary text-lg px-8 py-3"
              >
                Sign In
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform provides all the tools you need to create a professional portfolio that stands out.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="card p-6 hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Portfolio Builder?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of professionals who trust our platform to showcase their work and advance their careers.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <FiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Ready to Get Started?
                  </h3>
                  <p className="text-gray-600">
                    Create your professional portfolio in minutes
                  </p>
                </div>
                
                <div className="space-y-4">
                  <Link 
                    to="/register" 
                    className="btn-primary w-full flex items-center justify-center"
                  >
                    Start Building Now
                    <FiArrowRight className="ml-2" />
                  </Link>
                  
                  <p className="text-sm text-gray-500 text-center">
                    Free forever • No credit card required
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Start Building Your Portfolio Today
          </motion.h2>
          
          <motion.p 
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Join thousands of professionals who have already created stunning portfolios with our platform.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link 
              to="/register" 
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-md font-semibold text-lg transition-colors duration-200 inline-flex items-center"
            >
              Get Started Free
              <FiArrowRight className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home; 