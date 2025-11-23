# 🚗 ParkEase Malaysia - Parking Lot Booking System

A comprehensive, production-ready parking lot booking system built with React, TypeScript, Redux Toolkit, and Tailwind CSS. Features include user authentication, real-time parking slot visualization, booking management with advanced cancellation logic, analytics dashboards, and a visually stunning UI.

## ✨ Features

### 🔐 User Authentication

- Secure login with email/password
- Session management with JWT tokens
- Protected routes
- Demo account for testing

### 👤 User Profile Management

- View and edit personal information
- Manage vehicle details (plate number, model, color)
- Real-time profile updates

### 🅿️ Parking Slot Management

- Real-time availability visualization with color coding:
  - 🟢 **Green**: Available slots
  - 🔴 **Red**: Booked slots
  - 🟡 **Yellow**: Reserved slots
  - ⚪ **Gray**: Maintenance slots
- Interactive slot selection
- Detailed slot information (location, floor, price, features)
- Responsive grid layout

### 📅 Booking Management

- Create new bookings
- View booking history
- Real-time booking status tracking
- **Advanced Cancellation System** with refund logic:
  - ✅ **>24 hours before**: 100% refund
  - ⚠️ **2-24 hours before**: 50% refund
  - ❌ **<2 hours before**: Cancellation blocked
- Non-refundable booking warnings
- Cancellation confirmation workflow with reason selection

### 📊 Analytics & Insights

- **Interactive Charts** using Chart.js:
  - Line charts for booking trends
  - Bar charts for refund amounts
  - Pie charts for status distribution
- Real-time statistics (total bookings, revenue, refunds)
- Booking history analytics

### 🎨 Premium UI/UX

- **Glassmorphism** design with blur effects
- Smooth **animations** with Framer Motion
- **Responsive** design (mobile, tablet, desktop)
- **Dark mode** ready
- Custom gradient themes
- Toast notifications for feedback
- Loading skeletons
- Empty states with helpful messages

## 🛠️ Tech Stack

| Category             | Technologies                |
| -------------------- | --------------------------- |
| **Frontend**         | React 18, TypeScript        |
| **State Management** | Redux Toolkit               |
| **Styling**          | Tailwind CSS v3, Custom CSS |
| **Routing**          | React Router DOM v6         |
| **Animations**       | Framer Motion, AOS          |
| **Charts**           | Chart.js, React-Chartjs-2   |
| **Icons**            | Lucide React                |
| **HTTP Client**      | Axios                       |
| **Build Tool**       | Vite                        |
| **Date Handling**    | date-fns                    |

## 📁 Project Structure

````
src/
├── components/
│   ├── common/           # Reusable components
│   │   ├── Toast.tsx
│   │   ├── Loading.tsx
│   │   └── Modal.tsx
│   ├── auth/             # Authentication components
│   ├── booking/          # Booking components
│   │   ├── BookingCard.tsx
│   │   └── CancellationModal.tsx
│   ├── dashboard/        # Dashboard components
│   │   ├── ParkingSlotGrid.tsx
│   │   └── AnalyticsCharts.tsx
│   └── profile/          # Profile components
│       └── UserProfile.tsx
├── pages/
│   ├── LoginPage.tsx
│   └── DashboardPage.tsx
├── store/                # Redux state management
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── bookingSlice.ts
│   │   ├── parkingSlotsSlice.ts
│   │   └── uiSlice.ts
│   ├── hooks.ts
│   └── index.ts
├── services/             # API services
│   ├── authService.ts
│   ├── bookingService.ts
│   ├── parkingService.ts
│   ├── analyticsService.ts
│   └── mockData.ts       # Demo data
├── types/                # TypeScript types
│   └── index.ts
├── utils/                # Utility functions
│   └── formatters.ts
├── App.tsx
├── main.tsx
└── index.css             # Global styles

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd antigravity
````

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Demo Login Credentials

```
Email: demo@parkingsystem.my
Password: demo123
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# Mock Data (for development)
VITE_USE_MOCK=true
```

## 📚 Key Components

### Cancellation Logic

The cancellation system implements sophisticated refund calculations:

```typescript
// Refund Policy
if (hoursUntilStart >= 24) {
  refundPercentage = 100; // Full refund
} else if (hoursUntilStart >= 2 && hoursUntilStart < 24) {
  refundPercentage = 50; // Partial refund
} else {
  canCancel = false; // Cannot cancel
}
```

### Redux State Management

The application uses Redux Toolkit with the following slices:

- **authSlice**: User authentication and profile
- **bookingSlice**: Booking management and cancellations
- **parkingSlotsSlice**: Parking slot data and filters
- **uiSlice**: UI state (theme, modals, toasts)

### API Integration

All services support both **mock data** (for development) and **API endpoints** (for production):

```typescript
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK === "true";
```

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9',  // Customize primary color
        // ... other shades
      }
    }
  }
}
```

### Animations

Custom animations are defined in `index.css`:

```css
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}
.animate-slide-up {
  animation: slideUp 0.5s ease-out;
}
```

## 📦 Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🧪 Available Scripts

| Script            | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔐 Security Features

- JWT token-based authentication
- Protected routes
- Secure session management
- Input validation
- XSS protection

## 🌟 Future Enhancements

- [ ] Payment gateway integration (Stripe/RinggitPay)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] QR code generation for bookings
- [ ] Real-time WebSocket updates
- [ ] Advanced filtering and search
- [ ] Booking calendar view
- [ ] Multi-language support
- [ ] PWA capabilities

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Parking System Development Team**

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Charts by [Chart.js](https://www.chartjs.org/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- UI Framework by [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ for Malaysia's parking needs**

🚗 Happy Parking! 🅿️
