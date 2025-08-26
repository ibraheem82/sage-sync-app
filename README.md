# SageSync - Financial Management Platform

A comprehensive financial management platform designed for freelancers, online vendors, and tech enthusiasts. SageSync helps you manage invoices, track expenses, set financial goals, and maintain professional branding.

## 🚀 Features

### Authentication System
- **Login Page**: Secure user authentication with email/password
- **Registration Page**: Complete user onboarding with business information
- **Forgot Password**: Password reset functionality with email verification
- **Reset Password**: Secure password reset with token validation
- **Protected Routes**: Route protection based on authentication status
- **Session Management**: Persistent login sessions with localStorage
- **User Context**: Global authentication state management

### Dashboard
- **Financial Overview**: Real-time display of income, expenses, net profit, and pending invoices
- **Interactive Charts**: Visual representation of income vs expenses and expense categories
- **Goal Progress**: Track progress towards financial targets
- **AI Insights**: Smart recommendations based on your financial data

### Invoice Management
- **Professional Invoice Generator**: Create customizable invoices with your branding
- **Invoice List**: Manage and track all your invoices with filtering and search
- **Multiple Status Tracking**: Draft, Pending, Paid, and Overdue status management
- **Live Preview**: Real-time preview of invoices before sending
- **Export Options**: Download invoices as PDF

### Expense Tracking
- **Categorized Expenses**: Organize expenses by Business, Personal, and Tax Deductible categories
- **Visual Analytics**: Pie charts and bar charts for expense analysis
- **Receipt Management**: Track receipts for tax purposes
- **Advanced Filtering**: Filter by category, date range, and search terms
- **Export Functionality**: Export expense data for accounting

### Goal Tracking
- **Financial Goal Setting**: Set and track various types of financial goals
- **Progress Visualization**: Visual progress bars and charts
- **Milestone Tracking**: Break down goals into achievable milestones
- **Goal Categories**: Income, Savings, Equipment, and Personal goals
- **Real-time Updates**: Update progress and see immediate results

### Profile & Settings
- **Personal Information**: Manage your personal details and contact information
- **Business Information**: Configure business details for professional invoicing
- **Brand Customization**: Customize colors, logo, and company branding
- **Preferences**: Set currency, date format, timezone, and notification preferences
- **Security Settings**: Manage password, two-factor authentication, and login history

## 🛠 Technology Stack

- **Frontend Framework**: React 19.1.0
- **Styling**: Tailwind CSS 4.1.7
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SageSync/SageSync_Web
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗 Project Structure

```
SageSync_Web/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and static files
│   ├── components/        # Reusable UI components
│   │   ├── auth/          # Authentication components
│   │   │   ├── AuthContext.jsx      # Authentication state management
│   │   │   ├── ProtectedRoute.jsx   # Route protection
│   │   │   ├── LoginPage.jsx        # Login page
│   │   │   ├── RegisterPage.jsx     # Registration page
│   │   │   ├── ForgotPasswordPage.jsx # Forgot password
│   │   │   └── ResetPasswordPage.jsx  # Reset password
│   │   ├── ui/           # shadcn/ui components
│   │   ├── ExpenseTracker.jsx
│   │   ├── GoalTracker.jsx
│   │   ├── InvoiceGenerator.jsx
│   │   ├── InvoiceList.jsx
│   │   └── ProfileSettings.jsx
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.css           # Global styles and theme
│   ├── App.jsx           # Main application component
│   ├── index.css         # Base styles
│   └── main.jsx          # Application entry point
├── components.json        # shadcn/ui configuration
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
└── vite.config.js        # Vite configuration
```

## 🎨 Design System

### Color Palette
- **Primary**: Deep ocean blue (#1e40af) - Trust and professionalism
- **Secondary**: Emerald green (#10b981) - Growth and money
- **Accent**: Warm orange (#f59e0b) - Energy and attention
- **Background**: Clean whites and light grays

### Typography
- **Font Family**: System fonts for optimal performance
- **Responsive Sizing**: Scales appropriately across devices
- **Hierarchy**: Clear visual hierarchy with consistent spacing

### Components
- **Cards**: Clean, modern card-based layouts
- **Buttons**: Consistent styling with hover states
- **Forms**: User-friendly form inputs with validation
- **Charts**: Interactive and responsive data visualizations

## 📱 Responsive Design

SageSync is built with a mobile-first approach:

- **Mobile (320px+)**: Optimized for smartphones
- **Tablet (768px+)**: Enhanced layout for tablets
- **Desktop (1024px+)**: Full-featured desktop experience
- **Large Screens (1280px+)**: Optimized for large displays

### Mobile Features
- Touch-friendly interface
- Collapsible navigation
- Optimized form layouts
- Responsive charts and tables
- Swipe gestures support

## 🔧 Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build
- `pnpm run lint` - Run ESLint

## 🌟 Key Features Implementation

### Authentication System
- **AuthContext**: Global authentication state management with React Context
- **Protected Routes**: Automatic redirection based on authentication status
- **Form Validation**: Comprehensive validation for all authentication forms
- **Session Persistence**: Automatic login persistence with localStorage
- **Password Security**: Password strength indicators and secure reset flow
- **Demo Mode**: Works with mock authentication for testing

### Invoice Generator
- Dynamic form with real-time calculations
- Customizable templates with branding
- PDF export functionality (ready for backend integration)
- Email sending capabilities (ready for backend integration)

### Expense Tracker
- Real-time expense categorization
- Visual analytics with interactive charts
- Advanced filtering and search
- Tax-deductible expense tracking

### Goal Tracker
- Multiple goal types and categories
- Progress visualization with charts
- Milestone tracking
- Real-time progress updates

### Dashboard Analytics
- Financial overview cards
- Interactive charts using Recharts
- AI-powered insights and recommendations
- Goal progress tracking

## 🔐 Security Considerations

- Input validation on all forms
- XSS protection through React's built-in sanitization
- Secure routing with React Router
- Ready for HTTPS deployment
- Prepared for backend authentication integration

## 🚀 Deployment

### Development
```bash
pnpm run dev --host
```

### Production Build
```bash
pnpm run build
```

### Preview Production Build
```bash
pnpm run preview
```

## 🔮 Future Enhancements

### Planned Features
- **Backend Integration**: API integration for data persistence
- **Authentication**: User login and registration
- **Payment Gateway Integration**: Stripe, Flutterwave, Paystack
- **AI Features**: Smart expense categorization and financial insights
- **PWA Support**: Offline functionality and app-like experience
- **Email Integration**: Automated invoice sending
- **WhatsApp Integration**: Invoice sharing via WhatsApp
- **Multi-currency Support**: Support for multiple currencies
- **Advanced Reporting**: Detailed financial reports and analytics

### Technical Improvements
- **State Management**: Redux or Zustand for complex state
- **Testing**: Unit and integration tests
- **Performance**: Code splitting and lazy loading
- **Accessibility**: Enhanced ARIA support and keyboard navigation
- **Internationalization**: Multi-language support

## 📄 License

This project is proprietary software developed for SageSync.

## 🤝 Contributing

This is a proprietary project. For internal development guidelines, please refer to the team documentation.

## 📞 Support

For technical support or questions about the application, please contact the development team.

---

**SageSync** - Empowering freelancers and entrepreneurs with professional financial management tools.

