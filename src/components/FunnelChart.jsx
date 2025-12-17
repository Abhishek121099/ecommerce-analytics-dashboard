/**
 * Funnel Chart Component
 * 
 * Visualizes the e-commerce conversion funnel using a bar chart.
 * Shows user progression through: Visitors → Cart → Checkout → Purchase
 * 
 * This chart helps identify where the maximum user drop-off occurs
 * in the conversion process, enabling data-driven optimization.
 * 
 * Props:
 * - data: Metrics object containing funnel stage values
 */

import { Bar } from 'react-chartjs-2';

function FunnelChart({ data }) {
  // Data validation - ensure data exists before rendering
  if (!data) {
    return (
      <div className="chart-container">
        <p style={{ color: '#e2e8f0', textAlign: 'center', padding: '20px' }}>
          No data available for funnel analysis
        </p>
      </div>
    );
  }

  // Extract funnel stage values with safe defaults
  const visitors = data.visitors || 0;
  const cart = data.cart || 0;
  const checkout = data.checkout || 0;
  const purchase = data.purchase || 0;

  // Configure chart data structure
  const chartData = {
    labels: ['Visitors', 'Cart', 'Checkout', 'Purchase'],
    datasets: [
      {
        label: 'Users',
        data: [visitors, cart, checkout, purchase],
        // Color scheme: Blue → Green → Yellow → Red (funnel progression)
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(16, 185, 129, 1)',
          'rgba(251, 191, 36, 1)',
          'rgba(239, 68, 68, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  // Chart configuration options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false // Hide legend for cleaner look
      },
      title: {
        display: true,
        text: 'Funnel Conversion Analysis',
        font: {
          size: 14,
          weight: 600
        },
        color: '#e2e8f0',
        padding: {
          bottom: 8
        }
      },
      tooltip: {
        callbacks: {
          // Custom tooltip showing both count and percentage
          label: function(context) {
            const value = context.parsed.y;
            const percentage = visitors > 0 ? ((value / visitors) * 100).toFixed(1) : 0;
            return `${value.toLocaleString()} users (${percentage}%)`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return value.toLocaleString(); // Format large numbers
          },
          color: '#e2e8f0'
        },
        grid: {
          color: 'rgba(226, 232, 240, 0.1)'
        }
      },
      x: {
        ticks: {
          color: '#e2e8f0'
        },
        grid: {
          color: 'rgba(226, 232, 240, 0.1)'
        }
      }
    }
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
      <p className="chart-insight">
        💡 This helps identify where the maximum user drop-off occurs.
      </p>
    </div>
  );
}

export default FunnelChart;
