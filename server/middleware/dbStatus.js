const mongoose = require('mongoose');

const checkDbConnection = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: 'Database is not connected',
      error: 'Please ensure MongoDB is running or check your connection string',
      status: 'database_error'
    });
  }
  next();
};

module.exports = { checkDbConnection }; 