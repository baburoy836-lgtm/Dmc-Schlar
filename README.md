
# 🚀 StaffSync Attendance Pro

A high-performance, professional staff attendance management system built for modern workplaces. Features role-based access control (RBAC), real-time activity monitoring, and GPS-verified check-ins.

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-site-id/deploy-status)](https://app.netlify.com/start/deploy?repository=your-github-url)

## ✨ Key Features

### 👤 User Roles
- **Admin Dashboard**: Full visibility into organization-wide attendance, staff management, and reporting.
- **Staff Dashboard**: Intuitive interface for check-ins/check-outs with automated location tagging.

### 🛠 Technical Capabilities
- **GPS Verification**: Ensures staff are on-site during attendance logging.
- **Real-time Analytics**: Live charts for attendance trends using Recharts.
- **Reporting Engine**: Export monthly logs to CSV/XLSX formats.
- **Security**: Local session persistence and role-protected routes.

## 🏗 System Architecture

The application follows a clean, modular React architecture:
- **Frontend**: React 19 (ESM based) with Tailwind CSS for high-performance styling.
- **Routing**: Client-side SPA routing with Netlify fallback support.
- **Data Persistence**: LocalStorage-based simulation (ready to be swapped for MongoDB/PostgreSQL).
- **Authentication**: Custom Auth Provider context managing global state.

## 🚀 Getting Started

### Prerequisites
- A modern web browser.
- A static file server (like `serve`, `live-server`, or simply opening via Netlify).

### Local Development
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/staffsync-pro.git
   ```
2. Open `index.html` in your browser OR use a local server:
   ```bash
   npx serve .
   ```

## 🌐 Deployment

### Deploy to Netlify
This project is pre-configured for Netlify deployment.
1. Connect your GitHub repository to Netlify.
2. Set the **Build Command** to: `(None)`
3. Set the **Publish Directory** to: `.`
4. Netlify will automatically detect the `netlify.toml` and `_redirects` files.

## 📝 Demo Credentials
- **Admin**: `admin` / `admin123`
- **Staff**: `john_doe` / `staff123`

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.
