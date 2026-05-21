# Running MenuMinds

MenuMinds is a full-stack executive restaurant intelligence platform containerized with Docker for easy deployment and development.

## 🐳 Running with Docker (Recommended)

The easiest way to start the entire stack (Frontend + Backend) is using Docker Compose.

1.  **Open a terminal** in the project root.
2.  **Start the services**:
    ```bash
    docker compose up --build
    ```
3.  **Access the Application**:
    - **Frontend**: [http://localhost:5173](http://localhost:5173)
    - **Backend API**: [http://localhost:4000](http://localhost:4000)

---

## 🛠️ Running Locally (Without Docker)

If you prefer to run the services manually:

### 1. Start the Backend
1.  Navigate to `backend/`: `cd backend`
2.  Install dependencies: `composer install`
3.  Run the dev server: `php artisan serve --port=4000`

### 2. Start the Frontend
1.  Navigate to `frontend/`: `cd frontend`
2.  Install dependencies: `npm install`
3.  Run the dev server: `npm run dev` (Runs on port 5173)

---

## 🔑 Test Credentials
I have seeded the application with a default executive account for your convenience:

- **Email**: `owner@menuminds.com`
- **Password**: `owner_pass`

---

## 📂 Project Structure
- `/frontend`: Vite + React + Vanilla CSS (Premium "Executive" UI)
- `/backend`: Laravel 11 + PHP 8.4 (Intelligence & Analytics logic)
- `/docker-compose.yml`: Main orchestration file.
