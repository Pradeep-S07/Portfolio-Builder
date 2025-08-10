const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  },
  category: {
    type: String,
    enum: ['Programming', 'Design', 'Framework', 'Tool', 'Language', 'Other'],
    default: 'Other'
  }
});

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date
  },
  current: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    trim: true
  },
  achievements: [{
    type: String,
    trim: true
  }]
});

const educationSchema = new mongoose.Schema({
  degree: {
    type: String,
    required: true,
    trim: true
  },
  institution: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date
  },
  current: {
    type: Boolean,
    default: false
  },
  gpa: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    trim: true
  }
});

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String
  },
  technologies: [{
    type: String,
    trim: true
  }],
  githubUrl: {
    type: String,
    trim: true
  },
  liveUrl: {
    type: String,
    trim: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  }
});

const socialLinkSchema = new mongoose.Schema({
  platform: {
    type: String,
    required: true,
    enum: ['github', 'linkedin', 'twitter', 'facebook', 'instagram', 'youtube', 'website', 'other']
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  label: {
    type: String,
    trim: true
  }
});

const portfolioSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date
  },
  role: {
    type: String,
    enum: ['fullstack-developer', 'uiux-designer', 'digital-marketer', 'startup-founder', 'business-consultant', 'ecommerce-owner'],
    default: 'fullstack-developer'
  },
  theme: {
    type: String,
    enum: ['fullstack-developer', 'uiux-designer', 'digital-marketer', 'startup-founder', 'business-consultant', 'ecommerce-owner'],
    default: 'fullstack-developer'
  },
  // Personal Information
  personalInfo: {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    title: {
      type: String,
      trim: true
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 500
    },
    profilePicture: {
      type: String
    },
    location: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    }
  },
  // Skills
  skills: [skillSchema],
  // Experience
  experience: [experienceSchema],
  // Education
  education: [educationSchema],
  // Projects
  projects: [projectSchema],
  // Social Links
  socialLinks: [socialLinkSchema],
  // Analytics
  analytics: {
    views: {
      type: Number,
      default: 0
    },
    lastViewed: {
      type: Date
    }
  },
  // Customization
  customization: {
    primaryColor: {
      type: String,
      default: '#3B82F6'
    },
    secondaryColor: {
      type: String,
      default: '#1F2937'
    },
    fontFamily: {
      type: String,
      default: 'Inter'
    },
    showAnalytics: {
      type: Boolean,
      default: false
    }
  },
  // SEO
  seo: {
    title: {
      type: String,
      trim: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: 160
    },
    keywords: [{
      type: String,
      trim: true
    }]
  }
}, {
  timestamps: true
});

// Index for faster queries
portfolioSchema.index({ username: 1 });
portfolioSchema.index({ user: 1 });
portfolioSchema.index({ isPublished: 1 });

// Virtual for full name
portfolioSchema.virtual('personalInfo.fullName').get(function() {
  return `${this.personalInfo.firstName} ${this.personalInfo.lastName}`;
});

// Method to increment view count
portfolioSchema.methods.incrementViews = function() {
  this.analytics.views += 1;
  this.analytics.lastViewed = new Date();
  return this.save();
};

// Method to publish portfolio
portfolioSchema.methods.publish = function() {
  this.isPublished = true;
  this.publishedAt = new Date();
  return this.save();
};

// Method to unpublish portfolio
portfolioSchema.methods.unpublish = function() {
  this.isPublished = false;
  this.publishedAt = null;
  return this.save();
};

module.exports = mongoose.model('Portfolio', portfolioSchema); 