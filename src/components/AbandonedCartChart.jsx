/**
 * Abandoned Cart Chart Component
 * 
 * Visualizes abandoned cart trends over time using a bar chart.
 * Helps identify patterns in cart abandonment and optimize
 * checkout processes to reduce abandonment rates.
 * 
 * Features:
 * - Time-series data visualization
 * - Clear visual representation of abandonment trends
 * - Interactive tooltips with exact values
 * 
 * Props:
 * - abandonedCarts: Array of abandoned cart counts
 * - dates: Array of date labels corresponding to the data
 */

import { Bar } from 'react-chartjs-2';

function AbandonedCartChart({ abandonedCarts, dates }) {
  // Data validation
  if (!abandonedCarts || !dates || abandonedCarts.length === 0) {
    return (
      <div className="chart-container">
        <p style={{ color: '#e2e8f0', textAlign: 'center', padding: '20px' }}>
          No abandoned cart data available
        </p>
      </div>
    );
  }

  // Configure chart data
  const chartData = {
    labels: dates,
    datasets: [
      {
        label: 'Abandoned Carts',
        data: abandonedCarts,
        // Red color scheme to indicate lost opportunities
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgba(239, 68, 68, 1)',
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
        display: true,
        position: 'top',
        labels: {
          color: '#e2e8f0'
        }
      },
      title: {
        display: true,
        text: 'Abandoned Cart Analysis',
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
            return `${context.parsed.y} abandoned carts`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return value;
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

export default AbandonedCartChart;
