const express = require('express');
const { body } = require('express-validator');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');
const { auth, optionalAuth } = require('../middleware/auth');
const validate = require('../middleware/validation');

const router = express.Router();

// @route   GET /api/portfolio/:username
// @desc    Get public portfolio by username
// @access  Public
router.get('/:username', optionalAuth, async (req, res) => {
  try {
    const { username } = req.params;
    
    const portfolio = await Portfolio.findOne({ 
      username, 
      isPublished: true 
    }).populate('user', 'username firstName lastName');

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found or not published' });
    }

    // Increment view count if not the owner
    if (!req.user || req.user._id.toString() !== portfolio.user._id.toString()) {
      await portfolio.incrementViews();
    }

    res.json({ portfolio });
  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/portfolio
// @desc    Get user's own portfolio
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      // Create default portfolio for new user
              portfolio = new Portfolio({
          user: req.user._id,
          username: req.user.username,
          role: 'fullstack-developer',
          theme: 'fullstack-developer',
          personalInfo: {
          firstName: req.user.firstName,
          lastName: req.user.lastName,
          email: req.user.email
        }
      });
      await portfolio.save();
    }

    res.json({ portfolio });
  } catch (error) {
    console.error('Get user portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/portfolio
// @desc    Update user's portfolio
// @access  Private
router.put('/', auth, [
  body('username')
    .optional()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Username can only contain letters, numbers, underscores, and hyphens'),
  body('theme')
    .optional()
    .isIn(['fullstack-developer', 'uiux-designer', 'digital-marketer', 'startup-founder', 'business-consultant', 'ecommerce-owner'])
    .withMessage('Invalid theme selection'),
  body('role')
    .optional()
    .isIn(['fullstack-developer', 'uiux-designer', 'digital-marketer', 'startup-founder', 'business-consultant', 'ecommerce-owner'])
    .withMessage('Invalid role selection'),
  body('personalInfo.firstName')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('First name must be between 1 and 50 characters'),
  body('personalInfo.lastName')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Last name must be between 1 and 50 characters'),
  body('personalInfo.bio')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Bio must be less than 500 characters'),
  body('personalInfo.email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email')
], validate, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Check if username is being changed and if it's available
    if (req.body.username && req.body.username !== portfolio.username) {
      const existingPortfolio = await Portfolio.findOne({ 
        username: req.body.username,
        _id: { $ne: portfolio._id }
      });
      
      if (existingPortfolio) {
        return res.status(400).json({ message: 'Username is already taken' });
      }
    }

    // Update portfolio
    Object.keys(req.body).forEach(key => {
      if (key === 'skills' || key === 'experience' || key === 'education' || 
          key === 'projects' || key === 'socialLinks') {
        portfolio[key] = req.body[key];
      } else if (key === 'personalInfo' || key === 'customization' || key === 'seo') {
        portfolio[key] = { ...portfolio[key], ...req.body[key] };
      } else {
        portfolio[key] = req.body[key];
      }
    });

    await portfolio.save();

    res.json({ 
      message: 'Portfolio updated successfully',
      portfolio 
    });
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/portfolio/publish
// @desc    Publish user's portfolio
// @access  Private
router.post('/publish', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // Basic validation - ensure required fields are filled
    if (!portfolio.role) {
      return res.status(400).json({ 
        message: 'Please select a professional role before publishing' 
      });
    }
    
    if (!portfolio.personalInfo.firstName || !portfolio.personalInfo.lastName) {
      return res.status(400).json({ 
        message: 'Please complete your personal information before publishing' 
      });
    }

    await portfolio.publish();

    res.json({ 
      message: 'Portfolio published successfully',
      portfolioUrl: `${process.env.CLIENT_URL || 'http://localhost:3000'}/${portfolio.username}`
    });
  } catch (error) {
    console.error('Publish portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/portfolio/unpublish
// @desc    Unpublish user's portfolio
// @access  Private
router.post('/unpublish', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    await portfolio.unpublish();

    res.json({ message: 'Portfolio unpublished successfully' });
  } catch (error) {
    console.error('Unpublish portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/portfolio
// @desc    Delete user's portfolio
// @access  Private
router.delete('/', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    await Portfolio.findByIdAndDelete(portfolio._id);

    res.json({ message: 'Portfolio deleted successfully' });
  } catch (error) {
    console.error('Delete portfolio error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/portfolio/analytics
// @desc    Get portfolio analytics
// @access  Private
router.get('/analytics', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    res.json({ 
      analytics: portfolio.analytics,
      isPublished: portfolio.isPublished,
      publishedAt: portfolio.publishedAt
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/portfolio/migrate
// @desc    Migrate existing portfolios to include role field
// @access  Private
router.post('/migrate', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // If portfolio doesn't have a role field, set it based on theme or default
    if (!portfolio.role) {
      portfolio.role = portfolio.theme || 'fullstack-developer';
      portfolio.theme = portfolio.role; // Sync theme with role
      await portfolio.save();
    }

    res.json({ 
      message: 'Portfolio migrated successfully',
      portfolio 
    });
  } catch (error) {
    console.error('Migration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 