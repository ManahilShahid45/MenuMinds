# MenuMinds - Executive Restaurant Intelligence Documentation

MenuMinds is a premium, full-stack restaurant management and intelligence suite designed to empower high-end restaurant owners with data-driven insights, streamlined operations, and financial clarity.

## 🌟 Project Overview
MenuMinds transforms traditional restaurant management into a digital "Executive Suite." It moves beyond simple order tracking to provide sophisticated analytics, recipe cost optimization, and AI-driven business recommendations. The platform features a high-end dark aesthetic with gold accents, tailored for the luxury hospitality industry.

---

## 🚀 Technologies Used

### Frontend
- **React**: Modern component-based UI library.
- **Vite**: Ultra-fast build tool and development server.
- **Vanilla CSS**: Custom-crafted "Executive" design system with premium typography (Playfair Display & Inter).
- **React Router**: Seamless navigation between platform modules.
- **Chart.js**: High-performance data visualizations for analytics.

### Backend
- **Laravel 11 (PHP 8.4)**: Enterprise-grade MVC REST API architecture.
- **Eloquent ORM**: Elegant, active-record implementation for database management.
- **SQLite**: Local, persistent database stored in native Docker named volumes for maximum performance.
- **Docker & Docker Compose**: Containerization for "one-command" deployment.

---

## 📂 Code Structure

### Root Directory
- `docker-compose.yml`: Orchestrates the frontend and backend services.
- `package.json`: Root scripts for concurrent development.
- `HOW_TO_RUN.md`: Deployment instructions.

### Frontend (`/frontend`)
- `src/components/`: Modular UI components (Dashboard, Menu, Recipes, etc.).
- `src/services/api.js`: Centralized API communication layer.
- `src/styles/theme.css`: Global design tokens and premium styling.
- `src/App.jsx`: Core routing and data synchronization logic.

### Backend (`/backend`)
- `app/Http/Controllers/`: Core API logic and intelligence hooks (e.g., DashboardController, MenuController).
- `routes/api.php`: Centralized routing mapping frontend requests to controllers.
- `database/migrations/`: Database schema definitions ensuring version-controlled structure.
- `app/Models/`: Eloquent model definitions (Restaurant, MenuItem, Order, Recipe) representing data entities.

---

## 🛠️ Key Functionalities

### 1. Executive Dashboard
Real-time tracking of critical KPIs including total revenue, order volume, and top-performing dishes. Integrated visualizations compare item costs against sale prices.

### 2. Intelligent Onboarding & CSV Integration
Allows owners to upload their entire menu via CSV. The "Intelligence Hook" automatically generates historical mock data (50+ orders and top recipes) so the dashboard is immediately populated with insights.

### 3. Menu Management
Full CRUD (Create, Read, Update, Delete) suite for restaurant menus, allowing managers to categorize items, adjust pricing, and toggle status.

### 4. Order Tracking & History
A comprehensive log of all transactions, providing granular data on what was sold, when, and for how much.

### 5. Recipe & Cost Intelligence
Tracks ingredient costs for every dish. Automatically calculates the "Unit Cost" and provides margin analysis to identify which dishes are actually profitable.

### 6. AI Recommendation Engine
Analyzes sales and cost data to provide actionable business advice:
- **Promotion**: Identifying low-volume items for marketing boosts.
- **Pricing**: Alerting on low-margin items that need price adjustments.
- **Recipe Optimization**: Suggesting ingredient swaps for high-cost dishes.
- **Phase Out**: Recommending the removal of "dead" menu items.

### 7. Kitchen Display System (KDS)
A specialized view for back-of-house staff to track active orders and manage preparation status.

### 8. Financial Reporting
Exports comprehensive Performance and Profitability reports, summarizing sales velocity and profit margins across the entire menu.

---

## 🎯 Target Audience
- **Luxury Restaurant Owners**: Seeking a premium digital interface for their business.
- **Executive Chefs**: Focused on recipe costing and ingredient optimization.
- **Restaurant Managers**: Needing data-driven insights to improve sales and reduce waste.

---

## 🏃 How to Run

### Option A: Docker (Recommended)
```bash
docker compose up --build
```
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

### Option B: Local Development
1. **Backend**:
   ```bash
   cd backend
   composer install
   php artisan migrate
   php artisan serve --port=4000
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 👑 Ownership
**Founded and Developed by:**
- Mahnoor Asghar
- Manahil Shahid
