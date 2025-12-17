# E-Commerce Funnel & Conversion Analytics Dashboard

A comprehensive analytics dashboard built with React and Chart.js to visualize e-commerce performance metrics, track user journey through the conversion funnel, and identify optimization opportunities.

## 🎯 Project Overview

This dashboard provides real-time insights into e-commerce performance by tracking user behavior from initial visit through purchase completion. It enables data-driven decision making through interactive visualizations and dynamic filtering capabilities.

## ✨ Features

- **Funnel Analysis**: Visualize user progression through Visitors → Cart → Checkout → Purchase
- **Drop-off Analysis**: Identify critical drop-off points between funnel stages
- **Revenue Analytics**: Track revenue distribution across traffic channels
- **Conversion Tracking**: Monitor conversion rate trends over time
- **Abandoned Cart Analysis**: Analyze cart abandonment patterns
- **Dynamic Filtering**: Filter data by date range, device type, traffic source, and product category
- **Real-time Updates**: Metrics update dynamically based on filter selections
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🛠️ Tech Stack

- **React 18.3** - UI framework
- **Chart.js 4.4** - Data visualization
- **React-Chartjs-2** - React wrapper for Chart.js
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features (gradients, animations, grid)
- **Platzi Fake Store API** - Real-time product and user data

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── KpiCard.jsx     # Key Performance Indicator cards
│   ├── FunnelChart.jsx # Funnel conversion visualization
│   ├── DropOffChart.jsx # Drop-off rate analysis
│   ├── RevenueChart.jsx # Revenue by channel chart
│   ├── ConversionTrendChart.jsx # Conversion rate trends
│   ├── AbandonedCartChart.jsx # Abandoned cart analysis
│   └── Filters.jsx     # Filter controls component
├── pages/
│   └── Dashboard.jsx   # Main dashboard container
├── data/
│   ├── apiService.js  # API integration and data fetching
│   ├── dataset.js     # Dataset initialization and management
│   └── ecommerceData.js # Data layer and filtering logic
├── chartSetup.js        # Chart.js configuration
├── App.jsx             # Root application component
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd dashboard
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## 📊 Key Metrics Tracked

- **Total Visitors**: Website traffic volume
- **Total Orders**: Completed purchases
- **Conversion Rate**: Percentage of visitors who complete purchase
- **Total Revenue**: Total sales revenue
- **Abandoned Cart Rate**: Percentage of carts not completed

## 🎨 Design Features

- Modern dark theme with gradient accents
- Smooth animations and transitions
- Interactive hover effects
- Professional color scheme optimized for data visualization
- Responsive grid layouts
- Accessible form controls

## 🔧 Architecture Highlights

- **Component-Based**: Modular React components for maintainability
- **Performance Optimized**: useMemo for expensive calculations
- **API Integration**: Real-time data fetching from Platzi Fake Store API
- **Data Transformation**: Converts API data to analytics metrics
- **Fallback System**: Graceful degradation with static data if API fails
- **Data-Driven**: Centralized data layer with filtering logic
- **Type-Safe**: Prop validation and error handling
- **Scalable**: Easy to extend with additional metrics or charts

## 🌐 API Integration

The dashboard integrates with the **Platzi Fake Store API** to fetch real product, category, and user data:

- **Products API**: Fetches product catalog for revenue calculations
- **Categories API**: Maps categories to traffic channels
- **Users API**: Generates visitor metrics

The API data is transformed into analytics metrics:
- Product prices → Revenue calculations
- Categories → Channel distribution
- User count → Visitor metrics
- Product data → Funnel stage simulations

If the API is unavailable, the dashboard automatically falls back to static data to ensure continuous operation.

## 📈 Use Cases

- E-commerce performance monitoring
- Conversion funnel optimization
- Revenue channel analysis
- User behavior tracking
- Data-driven decision making

## 🤝 Contributing

This is a portfolio project. For questions or suggestions, please open an issue.

## 📝 License

This project is open source and available for educational purposes.

---

Built with ❤️ using React and Chart.js

