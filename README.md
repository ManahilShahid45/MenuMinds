# 🍽️ MenuMinds — Executive Restaurant Intelligence Platform

![PHP](https://img.shields.io/badge/PHP-8.4-777BB4)
![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20)
![React](https://img.shields.io/badge/React-18%2B-61DAFB)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

## 📖 Project Overview

**MenuMinds** is a premium, full-stack restaurant management and intelligence suite designed to empower high-end restaurant owners with data-driven insights, streamlined operations, and financial clarity. Moving beyond simple order tracking, MenuMinds acts as a digital "Executive Suite" providing sophisticated analytics, recipe cost optimization, and AI-driven business recommendations, all wrapped in a high-end dark aesthetic with gold accents tailored for luxury hospitality.

This project demonstrates advanced full-stack development — integrating a modern React frontend with an enterprise-grade Laravel API, all containerized with Docker for seamless deployment.

## 🎯 Key Features

### 📈 **Executive Dashboard**
- **Real-time KPI Tracking**: Monitor critical metrics like total revenue, order volume, and top-performing dishes.
- **Cost vs. Sale Analysis**: Integrated visualizations comparing item costs against sale prices using Chart.js.

### 🧠 **AI Recommendation Engine**
- **Promotion & Pricing**: Identifies low-volume items for marketing boosts and alerts on low-margin dishes.
- **Recipe Optimization**: Suggests ingredient swaps for high-cost recipes.
- **Menu Curation**: Recommends the removal of "dead" or underperforming menu items.

### 📊 **Intelligent Onboarding & CSV Integration**
- Upload your entire menu via CSV.
- The built-in "Intelligence Hook" automatically generates historical mock data (orders and recipes) so your dashboard instantly populates with actionable insights.

### 🍽️ **Comprehensive Management Tools**
- **Menu Management**: Full CRUD suite for categorizing items, adjusting pricing, and toggling availability.
- **Kitchen Display System (KDS)**: Specialized view for back-of-house staff to track active orders and manage preparation status.
- **Recipe & Cost Intelligence**: Tracks ingredient costs, calculates unit costs, and provides deep margin analysis.
- **Financial Reporting**: Exports detailed performance and profitability reports.

## 🛠️ Technologies Used

### **Backend**
- **PHP 8.4**: Core language
- **Laravel 11**: Enterprise-grade MVC REST API architecture
- **Eloquent ORM**: Elegant, active-record implementation
- **SQLite**: Local, persistent database using native Docker volumes

### **Frontend**
- **React 18**: Component-based modern UI
- **Vite**: Ultra-fast build tool and dev server
- **Chart.js**: High-performance data visualizations
- **Vanilla CSS**: Custom "Executive" design system with premium typography (Playfair Display & Inter)

### **Infrastructure**
- **Docker + Docker Compose**: One-command local deployment

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose — OR — PHP 8.4, Composer, and Node.js 18+

### With Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/menuminds.git
cd menuminds

# Build and start all services
docker compose up --build
```

| Service | URL |
|---------|-----|
| Frontend Dashboard | http://localhost:5173 |
| Backend API | http://localhost:4000 |

### Manual Setup (Local Development)

**Backend:**
```bash
cd backend
composer install
php artisan migrate
php artisan serve --port=4000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🔑 Test Credentials
The application is pre-seeded with a default executive account for your convenience:
- **Email**: `owner@menuminds.com`
- **Password**: `owner_pass`

## 🗂️ Project Structure

```
menuminds/
├── backend/                      # Laravel 11 API Backend
│   ├── app/Http/Controllers/     # API logic and intelligence hooks
│   ├── app/Models/               # Eloquent ORM models
│   ├── database/migrations/      # Version-controlled schema definitions
│   └── routes/api.php            # Centralized API routing
├── frontend/                     # React + Vite Dashboard
│   ├── src/components/           # Modular UI components (Dashboard, KDS, etc.)
│   ├── src/services/api.js       # Centralized API communication layer
│   ├── src/styles/theme.css      # Premium design tokens
│   └── src/App.jsx               # Core routing logic
├── docker-compose.yml            # Main orchestration file
└── package.json                  # Root scripts
```

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss scope.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push and open a Pull Request

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
