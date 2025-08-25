# 🚀 Dashboard Auth CRUD App

A modern full-stack dashboard application with authentication, CRUD operations, and comprehensive testing.

## ✨ Features

- 🔐 **JWT Authentication** - Secure login/logout system
- 📊 **Dashboard Analytics** - Statistics and data visualization
- 🛠️ **CRUD Operations** - Complete items management
- 📱 **Responsive Design** - Mobile-first approach
- 🧪 **99 E2E Tests** - Comprehensive Playwright testing
- 🎨 **Modern UI** - ShadCN/UI components with TailwindCSS

## 🛠️ Tech Stack

**Frontend:**
- React 19 + TypeScript + Vite
- ShadCN/UI + TailwindCSS
- Zustand (State Management)
- React Router

**Backend:**
- Express.js + TypeScript
- PostgreSQL + Prisma ORM
- JWT Authentication
- bcrypt Password Hashing

**Testing:**
- Playwright E2E Testing
- Cross-browser Support (Chromium, Firefox, WebKit)

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd dashboard-auth-crud
```

### 2. Setup Backend
```bash
cd server
npm install
cp .env.example .env

# Configure your database URL in .env
# DATABASE_URL="postgresql://user:password@localhost:5432/dashboard"
# JWT_SECRET="your-super-secret-jwt-key"

# Setup database
npx prisma migrate dev
npx prisma generate
```

### 3. Setup Frontend
```bash
cd ../client
npm install
cp .env.example .env.local

# Configure API URL in .env.local
# VITE_API_URL=http://localhost:3001
```

### 4. Run Application
```bash
# Terminal 1: Start Backend (port 3001)
cd server
npm run dev

# Terminal 2: Start Frontend (port 5173)
cd client
npm run dev
```

### 5. Access Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

### Default Login Credentials
```
Email: anasmufti95@gmail.com
Password: password
```

## 🧪 Testing

Run comprehensive E2E tests with Playwright:

```bash
cd client

# Run all tests
npx playwright test

# Run tests with UI
npx playwright test --ui

# Run specific test file
npx playwright test auth.spec.ts
```

**Test Coverage:**
- ✅ Authentication (12 tests)
- ✅ Dashboard (27 tests)
- ✅ CRUD Operations (15 tests)
- ✅ Navigation (15 tests)
- ✅ Analytics (6 tests)
- ✅ Settings (24 tests)

## 📁 Project Structure

```
dashboard-auth-crud/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── pages/          # Page Components
│   │   ├── lib/            # Utilities
│   │   └── store/          # State Management
│   └── tests/              # E2E Tests
└── server/                 # Backend (Express.js)
    ├── src/
    │   ├── routes/         # API Routes
    │   ├── middleware/     # Auth Middleware
    │   └── lib/            # Database Client
    └── prisma/             # Database Schema
```

## 🎯 Key Features

### Authentication
- Secure JWT-based authentication
- Protected routes
- Automatic token refresh
- Login/logout functionality

### Dashboard
- Real-time statistics
- Currency formatting (IDR)
- Responsive design
- Interactive navigation

### CRUD Operations
- Items management
- Create, read, update, delete
- Form validation
- Search functionality

### Settings
- System configuration
- Toggle features
- User preferences
- Mobile responsive

## 🔧 Available Scripts

### Frontend (client/)
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run Playwright tests
```

### Backend (server/)
```bash
npm run dev          # Start development server
npm run build        # Build TypeScript
npm start            # Start production server
```

### Database
```bash
npx prisma migrate dev    # Run database migrations
npx prisma generate       # Generate Prisma client
npx prisma studio        # Open Prisma Studio
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write E2E tests for new features
- Ensure all tests pass before committing
- Use conventional commit messages

## 📚 Documentation

For detailed step-by-step tutorial and learning materials, see [TUTORIAL.md](./TUTORIAL.md).

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error:**
```bash
# Check PostgreSQL is running
pg_ctl status

# Reset database
npx prisma migrate reset
```

**Port Already in Use:**
```bash
# Kill process on port 3001 (backend)
lsof -ti:3001 | xargs kill -9

# Kill process on port 5173 (frontend)  
lsof -ti:5173 | xargs kill -9
```

**Test Failures:**
```bash
# Clear Playwright cache
npx playwright install --force

# Run tests in headed mode
npx playwright test --headed
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [ShadCN/UI](https://ui.shadcn.com/) for the beautiful components
- [Playwright](https://playwright.dev/) for robust testing framework
- [Prisma](https://www.prisma.io/) for the excellent ORM
- [Vite](https://vitejs.dev/) for the fast build tool

---

**Happy Coding!** 💻✨

For questions or support, please open an issue in this repository.
