# Deployment Guide

This guide will help you deploy the Portfolio Builder application to various platforms.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB database (local or cloud)
- Git repository

## Environment Setup

### 1. Backend Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio-builder

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# File Upload Configuration
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880

# CORS Configuration
CLIENT_URL=https://your-frontend-domain.com

# Optional: Analytics
GOOGLE_ANALYTICS_ID=your-google-analytics-id
```

### 2. Frontend Environment Variables

Create a `.env` file in the `client` directory:

```env
REACT_APP_API_URL=https://your-backend-domain.com
REACT_APP_GA_ID=your-google-analytics-id
```

## Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)

#### Frontend Deployment (Vercel)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy to Vercel:**
   ```bash
   cd client
   vercel
   ```

3. **Configure environment variables in Vercel dashboard:**
   - `REACT_APP_API_URL`: Your backend URL

#### Backend Deployment (Render)

1. **Connect your GitHub repository to Render**

2. **Create a new Web Service:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `server`

3. **Add environment variables in Render dashboard**

4. **Set up MongoDB:**
   - Use MongoDB Atlas for cloud database
   - Update `MONGODB_URI` in environment variables

### Option 2: Netlify (Frontend) + Heroku (Backend)

#### Frontend Deployment (Netlify)

1. **Build the project:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Netlify:**
   - Drag and drop the `build` folder to Netlify
   - Or connect your GitHub repository

3. **Configure environment variables in Netlify dashboard**

#### Backend Deployment (Heroku)

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku:**
   ```bash
   heroku login
   ```

3. **Create Heroku app:**
   ```bash
   cd server
   heroku create your-app-name
   ```

4. **Add MongoDB addon:**
   ```bash
   heroku addons:create mongolab:sandbox
   ```

5. **Deploy:**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Option 3: Railway (Full Stack)

1. **Connect your GitHub repository to Railway**

2. **Create two services:**
   - Frontend service (root directory: `client`)
   - Backend service (root directory: `server`)

3. **Configure environment variables for both services**

4. **Set up MongoDB database in Railway**

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create MongoDB Atlas account**
2. **Create a new cluster**
3. **Set up database access (username/password)**
4. **Set up network access (IP whitelist)**
5. **Get connection string and update environment variables**

### Local MongoDB

1. **Install MongoDB locally**
2. **Start MongoDB service**
3. **Create database:**
   ```bash
   mongo
   use portfolio-builder
   ```

## File Upload Configuration

### For Cloud Deployment

For cloud deployments, consider using cloud storage services:

1. **AWS S3:**
   - Install: `npm install aws-sdk multer-s3`
   - Configure S3 bucket and credentials

2. **Cloudinary:**
   - Install: `npm install cloudinary multer-storage-cloudinary`
   - Configure Cloudinary credentials

3. **Update upload configuration in `server/routes/upload.js`**

## SSL/HTTPS Configuration

### Vercel/Netlify
- Automatic SSL certificates
- No additional configuration needed

### Heroku
- Automatic SSL for custom domains
- Add custom domain in Heroku dashboard

### Render
- Automatic SSL certificates
- Configure custom domain in dashboard

## Custom Domain Setup

1. **Purchase domain from domain registrar**
2. **Configure DNS settings:**
   - Frontend: Point to Vercel/Netlify
   - Backend: Point to Render/Heroku
3. **Add custom domain in deployment platform dashboard**

## Performance Optimization

### Frontend
1. **Enable compression in production**
2. **Optimize images and assets**
3. **Use CDN for static assets**
4. **Implement lazy loading**

### Backend
1. **Enable compression middleware**
2. **Implement caching strategies**
3. **Optimize database queries**
4. **Use PM2 for process management**

## Monitoring and Analytics

### Application Monitoring
1. **Set up error tracking (Sentry)**
2. **Configure logging (Winston)**
3. **Monitor performance (New Relic)**

### Analytics
1. **Google Analytics**
2. **Custom portfolio analytics**
3. **User behavior tracking**

## Security Considerations

1. **Use environment variables for sensitive data**
2. **Implement rate limiting**
3. **Set up CORS properly**
4. **Use HTTPS in production**
5. **Regular security updates**
6. **Input validation and sanitization**

## Troubleshooting

### Common Issues

1. **CORS errors:**
   - Check CORS configuration in backend
   - Verify frontend URL in environment variables

2. **Database connection issues:**
   - Verify MongoDB connection string
   - Check network access settings

3. **File upload issues:**
   - Check file size limits
   - Verify upload directory permissions

4. **Build errors:**
   - Check Node.js version compatibility
   - Verify all dependencies are installed

### Debug Mode

Enable debug mode for troubleshooting:

```bash
# Backend
NODE_ENV=development npm run dev

# Frontend
REACT_APP_DEBUG=true npm start
```

## Support

For deployment issues:
1. Check platform-specific documentation
2. Review error logs
3. Verify environment variables
4. Test locally before deploying

## Cost Estimation

### Free Tier Options
- **Vercel:** Free tier available
- **Netlify:** Free tier available
- **Render:** Free tier available
- **Heroku:** Free tier discontinued, paid plans start at $7/month
- **MongoDB Atlas:** Free tier available (512MB)

### Paid Plans
- **Vercel:** $20/month for Pro plan
- **Netlify:** $19/month for Pro plan
- **Render:** $7/month for Standard plan
- **Heroku:** $7/month for Basic plan
- **MongoDB Atlas:** $9/month for M0 cluster

## Conclusion

Choose the deployment option that best fits your needs and budget. For beginners, we recommend:
- **Frontend:** Vercel or Netlify
- **Backend:** Render or Railway
- **Database:** MongoDB Atlas

This combination provides a good balance of features, ease of use, and cost-effectiveness. 