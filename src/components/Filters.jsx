/**
 * Filters Component
 * 
 * Provides filter controls for the analytics dashboard.
 * Allows users to filter data by date range, device type, traffic source,
 * and product category. Uses controlled component pattern for state management.
 * 
 * Filter Options:
 * - Date Range: 7, 30, or 90 days
 * - Device Type: All, Mobile, Desktop, Tablet
 * - Traffic Source: All, Organic, Paid, Social, Email, Direct
 * - Product Category: All, Electronics, Clothing, Home, Books
 */

function Filters({ filters, onFilterChange }) {
  /**
   * Handle filter change event
   * Updates the filter state by merging new value with existing filters
   * 
   * @param {string} key - Filter key to update
   * @param {string} value - New filter value
   */
  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  return (
    <div className="filters-container">
      <h3 className="filters-title">Filters</h3>
      <div className="filters-grid">
        {/* Date Range Filter */}
        <div className="filter-group">
          <label htmlFor="dateRange">Date Range</label>
          <select
            id="dateRange"
            value={filters.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            className="filter-select"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>

        {/* Device Type Filter */}
        <div className="filter-group">
          <label htmlFor="deviceType">Device Type</label>
          <select
            id="deviceType"
            value={filters.deviceType}
            onChange={(e) => handleFilterChange('deviceType', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Devices</option>
            <option value="mobile">Mobile</option>
            <option value="desktop">Desktop</option>
            <option value="tablet">Tablet</option>
          </select>
        </div>

        {/* Traffic Source Filter */}
        <div className="filter-group">
          <label htmlFor="trafficSource">Traffic Source</label>
          <select
            id="trafficSource"
            value={filters.trafficSource}
            onChange={(e) => handleFilterChange('trafficSource', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Sources</option>
            <option value="organic">Organic Search</option>
            <option value="paid">Paid Ads</option>
            <option value="social">Social Media</option>
            <option value="email">Email Marketing</option>
            <option value="direct">Direct</option>
          </select>
        </div>

        {/* Product Category Filter */}
        <div className="filter-group">
          <label htmlFor="productCategory">Product Category</label>
          <select
            id="productCategory"
            value={filters.productCategory}
            onChange={(e) => handleFilterChange('productCategory', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="home">Home & Living</option>
            <option value="books">Books</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Filters;
