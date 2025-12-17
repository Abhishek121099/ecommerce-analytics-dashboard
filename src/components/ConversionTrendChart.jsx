/**
 * Conversion Trend Chart Component
 * 
 * Displays conversion rate trends over time using a line chart.
 * Shows daily or weekly conversion rate fluctuations to identify
 * patterns and optimize conversion strategies.
 * 
 * Features:
 * - Smooth line with filled area under curve
 * - Interactive tooltips showing exact values
 * - Responsive design for different screen sizes
 * 
 * Props:
 * - conversionRate: Array of conversion rate percentages
 * - dates: Array of date labels (e.g., ['Mon', 'Tue', ...])
 */

import { Line } from 'react-chartjs-2';

function ConversionTrendChart({ conversionRate, dates }) {
  // Data validation
  if (!conversionRate || !dates || conversionRate.length === 0) {
    return (
      <div className="chart-container">
        <p style={{ color: '#e2e8f0', textAlign: 'center', padding: '20px' }}>
          No conversion rate data available
        </p>
      </div>
    );
  }

  // Configure chart data
  const chartData = {
    labels: dates,
    datasets: [
      {
        label: 'Conversion Rate (%)',
        data: conversionRate,
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: true, // Fill area under line
        tension: 0.4, // Smooth curve
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: 'rgba(59, 130, 246, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2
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
        text: 'Conversion Rate Trend',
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
            return `Conversion Rate: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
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
      <Line data={chartData} options={options} />
    </div>
  );
}

export default ConversionTrendChart;
