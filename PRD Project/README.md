# WebEcho — Premium Web Hosting Platform (Official IT Brand of THE CTC AGENCY)

WebEcho is a full-stack, enterprise-grade premium web hosting and cloud infrastructure portal developed based on the project requirements document (PRD).

## System Credentials Matrix

For ease of immediate review, testing, and assessment:

| Portal | Role | Username / Email | Password | URL (Local Run) |
|---|---|---|---|---|
| **Client Portal** | Customer | `sarincse04@gmail.com` | `123456#` | [http://localhost:3000/portal/login](http://localhost:3000/portal/login) |
| **Admin Console** | Staff Admin | `admin@webecho.com` | `adminpass123` | [http://localhost:3000/portal/login](http://localhost:3000/portal/login) |

---

## Technical Stack Architecture

- **Frontend**: React (TypeScript) + Vite + Tailwind CSS v3. Integrated with custom glassmorphism styling, interactive sliders, custom SVG bandwidth analytics charts, and dynamic payment simulators.
- **Backend**: Python 3.12+ + Django REST Framework + SimpleJWT Token Authentication. Includes simulated modules for WHMCS client synchronization, domain check, and Razorpay signature checkout.
- **Database**: SQLite (Default for development) & support for PostgreSQL/MySQL container mapping.
- **Deployment**: Docker container layers, Docker Compose network linking, Nginx reverse proxy.

---

## Local Setup & Quick Start

### Method 1: Docker Compose (Recommended)

To run the complete system (frontend, backend, Nginx gateway, database seed operations) in a unified container network:

1. Ensure Docker Desktop is installed and running on your system.
2. From the root directory (`d:/PRD Project`), run:
   ```bash
   docker-compose up --build
   ```
3. Once running, access the user interface at:
   - **Frontend App**: [http://localhost:3000](http://localhost:3000)
   - **Backend API Docs / Django Admin**: [http://localhost:8000/admin_django/](http://localhost:8000/admin_django/)

---

### Method 2: Manual Local Running (No Docker)

#### 1. Backend Server Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run migrations & database seed scripts:
   ```bash
   python manage.py migrate
   python init_db.py
   ```
5. Start the REST API server:
   ```bash
   python manage.py runserver 8000
   ```

#### 2. Frontend React Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install Node.js packages:
   ```bash
   npm install
   ```
3. Start the Vite development bundle compiler:
   ```bash
   npm run dev
   ```
4. Access the web dashboard at: [http://localhost:3000](http://localhost:3000)

---

## REST API Documentation

All endpoints return standard JSON response configurations. For a detailed parameter checklist and step-by-step backend execution logic guides, view the full **[API Reference Documentation](file:///d:/PRD%20Project/API_DOCUMENTATION.md)**.

### 1. WHMCS Mock & Portal Services
- `POST /api/whmcs/client/register/`: Registers a client account profile.
- `POST /api/whmcs/client/login/`: Validates credentials, returns JWT tokens (`access` and `refresh`).
- `GET /api/whmcs/domains/search/?domain=query`: Resolves TLD availability and details for `.com`, `.in`, etc.
- `GET /api/whmcs/client/dashboard/`: Returns counts of active services, domains, and unpaid invoices (Protected).
- `GET /api/whmcs/blog_kb/sync/`: Pulls synced data for blog posts and solution articles.

### 2. Payments & Razorpay Mocks
- `POST /api/whmcs/payment/razorpay/create-order/`: Generates order IDs (Protected).
- `POST /api/whmcs/payment/razorpay/verify/`: Signature validation checks, triggers auto-provisioning of VM details, and updates stats.

### 3. Public Interactions
- `POST /api/whmcs/contact/messages/`: Saves customer queries to the database.

---

## Project Structure Overview

```text
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── db.sqlite3            # Seeding database
│   ├── init_db.py            # Database seeder script
│   ├── manage.py
│   ├── requirements.txt
│   ├── core/                 # Settings, base url routers
│   └── whmcs_mock/           # Models, Views, URLs
└── frontend/
    ├── Dockerfile
    ├── index.html
    ├── nginx.conf            # SPA routing config
    ├── package.json
    ├── tailwind.config.js
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── index.css         # Styling system & custom gradients
        ├── App.tsx           # Router mappings
        ├── components/       # Shared UI (Navbar, Footer, Modals)
        └── pages/            # Public pages & dashboards
```
