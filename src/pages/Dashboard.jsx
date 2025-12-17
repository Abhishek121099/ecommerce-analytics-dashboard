/**
 * Dashboard Component
 * 
 * Main dashboard container that orchestrates all analytics components.
 * Manages filter state, calculates metrics, and renders the complete
 * analytics interface including KPIs, charts, and filters.
 * 
 * Component Architecture:
 * - State management for filters
 * - Memoized metric calculations for performance
 * - Responsive grid layouts for KPIs and charts
 * - Real-time data updates based on filter changes
 */

import { useState, useMemo, useEffect } from 'react';
import { getFilteredMetrics } from '../data/ecommerceData';
import { initializeDataset } from '../data/dataset';
import KpiCard from '../components/KpiCard';
import FunnelChart from '../components/FunnelChart';
import DropOffChart from '../components/DropOffChart';
import RevenueChart from '../components/RevenueChart';
import ConversionTrendChart from '../components/ConversionTrendChart';
import AbandonedCartChart from '../components/AbandonedCartChart';
import Filters from '../components/Filters';

function Dashboard() {
  // State for data loading
  const [isLoading, setIsLoading] = useState(true);
  const [dataError, setDataError] = useState(null);

  // Initialize filter state with default values
  const [filters, setFilters] = useState({
    dateRange: '30',
    deviceType: 'all',
    trafficSource: 'all',
    productCategory: 'all'
  });

  /**
   * Initialize dataset from API on component mount (non-blocking)
   */
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setDataError(null);
        // Try to load from API in background, but don't block rendering
        await initializeDataset();
      } catch (error) {
        // Silently fail - we have static data as fallback
        console.warn('API data unavailable, using static data');
        setDataError('Using static data. API unavailable.');
      } finally {
        // Always set loading to false
        setIsLoading(false);
      }
    };

    // Load data in background, don't wait for it
    loadData().catch(() => {
      // Ignore errors, we have fallback data
      setIsLoading(false);
    });
  }, []);

  /**
   * Calculate filtered metrics using useMemo for performance optimization
   * Recalculates only when filters change, preventing unnecessary re-renders
   */
  const metrics = useMemo(() => getFilteredMetrics(filters), [filters]);

  /**
   * Determine if any non-default filters are active
   * Used to show/hide the filter indicator badge
   */
  const hasActiveFilters = useMemo(() => {
    return filters.dateRange !== '30' || 
           filters.deviceType !== 'all' || 
           filters.trafficSource !== 'all' || 
           filters.productCategory !== 'all';
  }, [filters]);

  /**
   * Format currency values for display
   * Uses Intl.NumberFormat for proper localization
   */
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value);
  };

  /**
   * Format numeric values with thousand separators
   * Improves readability of large numbers
   */
  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  // Show loading indicator but still render dashboard with static data
  // This ensures the site is always visible

  return (
    <div className="dashboard">
      {/* Loading Indicator */}
      {isLoading && (
        <div style={{
          marginBottom: '16px',
          padding: '12px 16px',
          background: 'rgba(59, 130, 246, 0.1)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: '10px',
          color: '#93c5fd',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>⏳</span>
          <span>Loading fresh data from API...</span>
        </div>
      )}

      {/* Data Error Notification */}
      {dataError && (
        <div style={{
          marginBottom: '16px',
          padding: '12px 16px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '10px',
          color: '#fca5a5',
          fontSize: '13px'
        }}>
          ⚠️ {dataError}
        </div>
      )}

      {/* Dashboard Overview Section */}
      <div className="dashboard-description">
        <div className="description-content">
          <h2 className="description-title">📊 Analytics Overview</h2>
          <p className="description-text">
            This dashboard provides real-time insights into your e-commerce performance, tracking 
            user behavior from initial visit through purchase completion. Monitor key performance 
            indicators, analyze conversion funnels, identify drop-off points, and optimize revenue 
            channels to drive business growth.
          </p>
          <div className="description-stats">
            <div className="stat-item">
              <span className="stat-label">Data Source</span>
              <span className="stat-value">Live Analytics</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Update Frequency</span>
              <span className="stat-value">Real-time</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Time Range</span>
              <span className="stat-value">Customizable</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <Filters filters={filters} onFilterChange={setFilters} />
      
      {/* Active Filter Indicator */}
      {hasActiveFilters && (
        <div className="filter-indicator">
          <span className="filter-icon">🔍</span>
          <span>Filters active - Showing filtered data</span>
        </div>
      )}
      
      {/* Key Performance Indicators Grid */}
      <div className="kpi-grid">
        <KpiCard
          title="Total Visitors"
          value={formatNumber(metrics.visitors)}
          subtitle="Website visitors"
          icon="👥"
        />
        <KpiCard
          title="Total Orders"
          value={formatNumber(metrics.purchase)}
          subtitle="Completed purchases"
          icon="🛒"
        />
        <KpiCard
          title="Overall Conversion Rate"
          value={`${metrics.overallConversionRate}%`}
          subtitle="Visitors to purchase"
          icon="📈"
        />
        <KpiCard
          title="Total Revenue"
          value={formatCurrency(metrics.revenue)}
          subtitle="Total sales revenue"
          icon="💰"
        />
        <KpiCard
          title="Abandoned Cart Rate"
          value={`${metrics.abandonedCartRate}%`}
          subtitle="Carts not completed"
          icon="⚠️"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div className="charts-grid">
        {/* Funnel Conversion Chart - Full Width */}
        <div className="chart-card full-width">
          <FunnelChart data={metrics} />
        </div>

        {/* Drop-off Analysis Chart */}
        <div className="chart-card">
          <DropOffChart data={metrics} />
        </div>

        {/* Revenue by Channel Chart */}
        <div className="chart-card">
          <RevenueChart channels={metrics.channels} />
        </div>

        {/* Conversion Rate Trend Chart - Full Width */}
        <div className="chart-card full-width">
          <ConversionTrendChart 
            conversionRate={metrics.conversionRate} 
            dates={metrics.dates}
          />
        </div>

        {/* Abandoned Cart Analysis Chart - Full Width */}
        <div className="chart-card full-width">
          <AbandonedCartChart 
            abandonedCarts={metrics.abandonedCarts} 
            dates={metrics.dates}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
