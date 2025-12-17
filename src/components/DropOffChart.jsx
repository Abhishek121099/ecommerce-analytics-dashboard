/**
 * Drop-Off Chart Component
 * 
 * Analyzes drop-off rates between funnel stages using a bar chart.
 * Shows percentage of users lost at each transition:
 * - Visitors → Cart
 * - Cart → Checkout
 * - Checkout → Purchase
 * 
 * This visualization helps identify the most critical drop-off points
 * for optimization efforts.
 * 
 * Props:
 * - data: Metrics object containing drop-off rate calculations
 */

import { Bar } from 'react-chartjs-2';

function DropOffChart({ data }) {
  // Data validation
  if (!data) {
    return (
      <div className="chart-container">
        <p style={{ color: '#e2e8f0', textAlign: 'center', padding: '20px' }}>
          No data available for drop-off analysis
        </p>
      </div>
    );
  }

  // Configure chart data with drop-off percentages
  const chartData = {
    labels: ['Visitors → Cart', 'Cart → Checkout', 'Checkout → Purchase'],
    datasets: [
      {
        label: 'Drop-off Rate (%)',
        data: [
          parseFloat(data.visitorsToCartDropOff),
          parseFloat(data.cartToCheckoutDropOff),
          parseFloat(data.checkoutToPurchaseDropOff)
        ],
        // Red color scheme to indicate drop-offs
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 101, 101, 0.8)',
          'rgba(248, 113, 113, 0.8)'
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(245, 101, 101, 1)',
          'rgba(248, 113, 113, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  // Chart configuration
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Drop-Off Analysis',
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
          label: function(context) {
            return `${context.parsed.y.toFixed(1)}% drop-off`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100, // Percentage scale
        ticks: {
          callback: function(value) {
            return value + '%';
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
    </div>
  );
}

export default DropOffChart;
