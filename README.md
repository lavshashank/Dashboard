# 🚀 Modern Dashboard Application

A comprehensive React.js dashboard application featuring authentication, project management, and an intuitive user interface with modern design patterns.

## ✨ Features

### 🔐 Authentication System
- **Secure Login/Logout**: Complete authentication flow with demo credentials
- **Persistent Sessions**: User data saved in localStorage
- **Protected Routes**: Automatic redirect to login for unauthorized access
- **Loading States**: Smooth loading animations during authentication

### 📊 Dashboard Pages
- **Dashboard Overview**: Quick stats, recent projects, and activity feed
- **All Projects**: Paginated project listing with search and filtering
- **My Collaborations**: Collaboration-specific project management
- **Private Projects**: Secure private project workspace
- **Profile Management**: User profile editing and settings
- **Rewards System**: Badge-based achievement system
- **Trash Management**: Deleted items recovery and management

### 🎨 Modern UI/UX
- **Minimalistic Design**: Clean geometric icons and modern typography
- **Collapsible Sidebar**: Expandable/collapsible navigation with smooth animations
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Elements**: Hover effects, smooth transitions, and micro-interactions
- **Professional Color Scheme**: Modern blue gradient theme with excellent contrast

### 🔧 Advanced Functionality
- **Project Details**: Expandable topics and subtopics with action buttons
- **Pagination**: Smart pagination with page numbers and navigation
- **Search & Filter**: Real-time search and category filtering
- **State Management**: React Context for global state management
- **Error Handling**: User-friendly error messages and validation

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/lavshashank/Desktop/Dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and navigate to `http://localhost:3000`**

### Demo Credentials

Use these credentials to access the application:
- **Email**: `demo@example.com`
- **Password**: `demo123`

## 📁 Project Structure

```
src/
├── contexts/
│   └── AuthContext.js     # Authentication context and state management
├── components/
│   ├── Layout.js          # Main layout wrapper with sidebar and header
│   ├── Sidebar.js         # Enhanced collapsible sidebar navigation
│   ├── Header.js          # Top header with breadcrumbs and search
│   ├── ProjectCard.js     # Individual project card component
│   ├── TopicCard.js       # Expandable topic card component
│   └── Pagination.js      # Pagination controls
├── pages/
│   ├── Login.js           # Modern login page with authentication
│   ├── Dashboard.js       # Main dashboard overview
│   ├── AllProjects.js     # All projects listing page
│   ├── MyCollaborations.js # Collaboration projects page
│   ├── PrivateProjects.js # Private projects page
│   ├── Profile.js         # User profile management
│   ├── Rewards.js         # Rewards and badges page
│   ├── Trash.js           # Trash management page
│   └── ProjectDetail.js   # Individual project detail page
├── App.js                 # Main app component with routing and auth
├── index.js               # App entry point
└── index.css              # Global styles with modern design system
```

## 🎯 Usage Guide

### Authentication
1. **Login**: Enter demo credentials or use the "Use Demo Account" button
2. **Navigation**: Use the sidebar to navigate between different sections
3. **Logout**: Click the logout button in the sidebar user profile section

### Project Management
1. **View Projects**: Browse all projects with pagination controls
2. **Open Project**: Click "+ Open Project" to view detailed project information
3. **Explore Topics**: Click on topic headers to expand/collapse subtopics
4. **Collaborations**: Manage collaborative projects in the dedicated section
5. **Private Projects**: Access and manage private project workspace

### Sidebar Features
1. **Collapse/Expand**: Click the toggle button to minimize/maximize sidebar
2. **Navigation**: Click on menu items to navigate between pages
3. **Submenus**: Expand project submenus to access specific sections
4. **User Profile**: View user information and logout functionality

## 🎨 Design System

### Color Palette
- **Primary**: `#0ea5e9` (Sky Blue)
- **Secondary**: `#3b82f6` (Blue)
- **Background**: `#fafbfc` (Light Gray)
- **Text**: `#111827` (Dark Gray)
- **Accent**: `#8b5cf6` (Purple)

### Typography
- **Font Family**: Inter (with system font fallbacks)
- **Headings**: 800 weight with -0.025em letter spacing
- **Body**: 500 weight with 1.6 line height
- **Small Text**: 400 weight for secondary information

### Icons
- **Minimalistic**: Clean geometric symbols (⊞, ⊡, ○, ◇, ⊟, ◐)
- **Consistent**: Unified icon system throughout the application
- **Scalable**: Vector-based icons that work at any size

## 📊 Sample Data

The application includes comprehensive placeholder data:

### Projects (6 total)
- Science, Mathematics, Physics, Chemistry, Biology, Computer Science
- Each with categories (UNDERGRAD/POST GRADUATE)
- Links and topics counts
- Detailed topic lists with subtopics

### User Profiles
- Demo user with complete profile information
- Role-based access and permissions
- Department and university information

### Rewards System
- 6 different badge categories
- Achievement, Collaboration, Learning, Productivity badges
- Points system with earned/not earned states

## 🔧 Customization

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.js`
3. Update sidebar navigation in `src/components/Sidebar.js`
4. Add breadcrumb logic in `src/components/Header.js`

### Styling Modifications
- **Global Styles**: Modify `src/index.css`
- **Component Styles**: Update individual component files
- **Color Scheme**: Update CSS custom properties
- **Animations**: Modify transition and animation properties

### Data Management
- **Project Data**: Update data in respective page components
- **User Data**: Modify `src/contexts/AuthContext.js`
- **Sample Content**: Update placeholder data in components

## 🛠️ Technologies Used

### Core Technologies
- **React 18**: Modern React with hooks and context
- **React Router DOM**: Client-side routing and navigation
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript ES6+**: Modern JavaScript features

### Design & UX
- **CSS Grid & Flexbox**: Responsive layout system
- **CSS Animations**: Smooth transitions and micro-interactions
- **CSS Custom Properties**: Consistent design tokens
- **Responsive Design**: Mobile-first approach

### Development Tools
- **Create React App**: Development environment
- **ESLint**: Code linting and quality
- **Git**: Version control
- **npm**: Package management

## 🚀 Performance Features

- **Lazy Loading**: Components loaded on demand
- **Optimized Animations**: Hardware-accelerated CSS transitions
- **Efficient State Management**: Context-based state with minimal re-renders
- **Responsive Images**: Optimized for different screen sizes
- **Smooth Scrolling**: Custom scrollbar styling

## 🔒 Security Features

- **Protected Routes**: Authentication-based access control
- **Input Validation**: Form validation and error handling
- **Secure Storage**: localStorage for session persistence
- **XSS Protection**: Sanitized user inputs

## 📱 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For support or questions:
- Check the documentation above
- Review the code comments
- Open an issue for bugs or feature requests

---

**Built with ❤️ using React and modern web technologies**
