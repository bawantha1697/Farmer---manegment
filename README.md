# 🌾 Farmer Management System

A modern web application for managing farmer records, crop data, and farm operations built with Vue 3, Vite, and Tailwind CSS.

## ✨ Features

- **Dashboard**: Overview of key metrics including total farmers, crops, active crops, and revenue
- **Farmers Management**: View and manage farmer records with detailed information
- **Crops Management**: Track crop plantings, harvests, and growing status
- **Sales Tracking**: Record and monitor sales transactions with revenue analytics
- **Authentication**: Simple login system with route protection
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

## 🛠️ Tech Stack

- **Vue 3**: Progressive JavaScript framework
- **Vite**: Next-generation frontend build tool
- **Vue Router**: Official router for Vue.js
- **Pinia**: State management library for Vue
- **Tailwind CSS**: Utility-first CSS framework

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.vue   # Top navigation bar
│   ├── Sidebar.vue  # Side navigation menu
│   ├── Card.vue     # Card container component
│   └── Table.vue    # Data table component
├── pages/           # Page components
│   ├── Dashboard.vue
│   ├── Farmers.vue
│   ├── Crops.vue
│   ├── Sales.vue
│   └── Login.vue
├── layouts/         # Layout components
│   └── MainLayout.vue
├── router/          # Vue Router configuration
│   └── index.js
├── stores/          # Pinia stores
│   ├── auth.js      # Authentication store
│   └── farmer.js    # Farmer data store
├── mock/            # Mock API data
│   └── data.js
├── assets/          # Static assets
├── App.vue          # Root component
├── main.js          # Application entry point
└── style.css        # Global styles with Tailwind directives
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/bawantha1697/Farmer---manegment.git
cd Farmer---manegment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🔐 Authentication

The application includes a simple authentication system. For demo purposes, you can log in with any email and password combination.

**Demo Credentials:**
- Email: any valid email (e.g., admin@example.com)
- Password: any password

## 📊 Mock Data

The application comes with pre-populated mock data for:
- 5 Farmers with complete profiles
- 6 Crop entries with planting and harvest information
- 5 Sales records with revenue details

All data is stored in `src/mock/data.js` and can be easily modified or extended.

## 🎨 Components

### Reusable Components

- **Navbar**: Application header with branding and logout functionality
- **Sidebar**: Navigation menu with active route highlighting
- **Card**: Flexible card container with optional title and footer slots
- **Table**: Data table with customizable columns and cell templates

### Pages

- **Dashboard**: Overview with statistics and recent activity
- **Farmers**: Complete farmer directory with detailed information
- **Crops**: Crop management with status tracking
- **Sales**: Sales records with revenue analytics
- **Login**: Authentication page with form validation

## 🎯 State Management

The application uses Pinia for state management with two main stores:

- **Auth Store**: Manages user authentication state
- **Farmer Store**: Manages farmers, crops, and sales data

## 🛣️ Routing

Protected routes require authentication. Unauthenticated users are redirected to the login page.

## 🎨 Styling

The application uses Tailwind CSS for styling with a clean, modern design. The color scheme features:
- Green primary colors for agricultural theme
- Responsive grid layouts
- Smooth transitions and hover effects

## 📝 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ using Vue 3 + Vite

