/**
 * Chart.js Configuration Module
 * 
 * Centralized Chart.js setup and registration.
 * Registers all chart types and plugins needed across the dashboard
 * to ensure consistent chart rendering and reduce bundle size.
 * 
 * Registered Components:
 * - Bar charts (funnel, drop-off, abandoned carts)
 * - Line charts (conversion trends)
 * - Doughnut charts (revenue by channel)
 * - All necessary scales and plugins
 */

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';

// Register all Chart.js components once at application startup
// This approach is more efficient than registering in each component
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Filler,
  Title,
  Tooltip,
  Legend
);

export default ChartJS;
