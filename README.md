# Portfolio Builder

A full-stack web application built with the MERN stack (MongoDB, Express.js, React, Node.js) that allows users to create and customize their personal portfolio websites without writing any code.

## Features

### Core Features
- **User Authentication**: JWT-based sign up, login, and logout
- **User Dashboard**: Manage portfolio elements (bio, skills, experience, education, projects)
- **Role-Based Themes**: 6+ professionally designed themes automatically applied based on your professional role
- **Live Preview**: Real-time preview of portfolio changes
- **One-Click Publish**: Generate public, shareable portfolio links
- **Responsive Design**: Optimized for desktop and mobile devices

### Portfolio Elements
- Personal information (name, bio, profile picture)
- Skills and expertise
- Work experience
- Education details
- Projects with images and links
- Contact information
- Social media links

### Professional Roles & Themes
- **Full Stack Developer**: Tech-focused theme with code samples and project showcase
- **UI/UX Designer**: Creative theme emphasizing design work and case studies
- **Digital Marketer**: Results-driven theme highlighting campaigns and analytics
- **Startup Founder**: Leadership theme showcasing vision and achievements
- **Business Consultant**: Trust-building theme with expertise and case studies
- **E-commerce Owner**: Business-focused theme highlighting products and growth

### Optional Features
- PDF resume download
- Dark/light mode toggle
- Basic analytics for portfolio views

## Tech Stack

### Frontend
- React.js
- TailwindCSS
- React Router
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads

### Deployment
- Frontend: Vercel/Netlify
- Backend: Render/Heroku
- Database: MongoDB Atlas

## Project Structure

```
portfolio-builder/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── styles/
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-builder
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**
   - Create `.env` file in the server directory
   - Add your MongoDB connection string and JWT secret

5. **Run the application**
   ```bash
   # Start backend (from server directory)
   npm run dev
   
   # Start frontend (from client directory)
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Portfolio Management
- `GET /api/portfolio/:username` - Get public portfolio
- `GET /api/portfolio` - Get user's portfolio (authenticated)
- `PUT /api/portfolio` - Update portfolio
- `POST /api/portfolio/publish` - Publish portfolio

### File Upload
- `POST /api/upload` - Upload profile picture and project images

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License 