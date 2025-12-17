/**
 * Revenue Chart Component
 * 
 * Displays revenue distribution across different traffic channels
 * using a doughnut chart. Shows the percentage contribution of each
 * channel to total revenue.
 * 
 * Channels tracked:
 * - Organic Search
 * - Paid Ads
 * - Social Media
 * - Email Marketing
 * - Direct
 * 
 * Props:
 * - channels: Object with channel names as keys and percentages as values
 */

import { Doughnut } from 'react-chartjs-2';

function RevenueChart({ channels }) {
  // Data validation
  if (!channels || Object.keys(channels).length === 0) {
    return (
      <div className="chart-container">
        <p style={{ color: '#e2e8f0', textAlign: 'center', padding: '20px' }}>
          No channel data available
        </p>
      </div>
    );
  }

  // Extract channel names and values
  const channelNames = Object.keys(channels);
  const channelValues = Object.values(channels);

  // Configure chart data
  const chartData = {
    labels: channelNames,
    datasets: [
      {
        label: 'Revenue Share (%)',
        data: channelValues,
        // Distinct colors for each channel
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(16, 185, 129, 1)',
          'rgba(251, 191, 36, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(139, 92, 246, 1)'
        ],
        borderWidth: 2
      }
    ]
  };

  // Chart configuration
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right', // Legend on the right side
        labels: {
          padding: 10,
          font: {
            size: 11
          },
          color: '#e2e8f0',
          boxWidth: 12,
          boxHeight: 12
        }
      },
      title: {
        display: true,
        text: 'Revenue by Channel',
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
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value}%`;
          }
        }
      }
    }
  };

  return (
    <div className="chart-container">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}

export default RevenueChart;
