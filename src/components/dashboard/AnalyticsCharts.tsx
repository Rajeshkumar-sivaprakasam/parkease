import { Line, Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import type { BookingAnalytics } from '../../types';
import { formatCurrency } from '../../utils/formatters';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface AnalyticsChartsProps {
  analytics: BookingAnalytics;
}

const AnalyticsCharts = ({ analytics }: AnalyticsChartsProps) => {
  // Booking Trends Line Chart
  const bookingTrendsData = {
    labels: analytics.bookingTrends.map((t) => t.date),
    datasets: [
      {
        label: 'Bookings',
        data: analytics.bookingTrends.map((t) => t.count),
        borderColor: 'rgb(14, 165, 233)',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Refund Trends Bar Chart
  const refundTrendsData = {
    labels: analytics.refundTrends.map((t) => t.date),
    datasets: [
      {
        label: 'Refund Amount (MYR)',
        data: analytics.refundTrends.map((t) => t.amount),
        backgroundColor: 'rgba(239, 68, 68, 0.7)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 2,
      },
    ],
  };

  // Status Distribution Pie Chart
  const statusDistributionData = {
    labels: analytics.statusDistribution.map((s) => s.status),
    datasets: [
      {
        data: analytics.statusDistribution.map((s) => s.count),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: ['rgb(34, 197, 94)', 'rgb(59, 130, 246)', 'rgb(239, 68, 68)'],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <h3 className="text-sm font-semibold opacity-90 mb-1">Total Bookings</h3>
          <p className="text-3xl font-bold">{analytics.totalBookings}</p>
        </div>
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-sm font-semibold opacity-90 mb-1">Active Bookings</h3>
          <p className="text-3xl font-bold">{analytics.activeBookings}</p>
        </div>
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <h3 className="text-sm font-semibold opacity-90 mb-1">Total Revenue</h3>
          <p className="text-3xl font-bold">{formatCurrency(analytics.totalRevenue)}</p>
        </div>
        <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
          <h3 className="text-sm font-semibold opacity-90 mb-1">Total Refunds</h3>
          <p className="text-3xl font-bold">{formatCurrency(analytics.totalRefunds)}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Trends */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Booking Trends
          </h3>
          <div className="h-64">
            <Line data={bookingTrendsData} options={chartOptions} />
          </div>
        </div>

        {/* Status Distribution */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Booking Status Distribution
          </h3>
          <div className="h-64">
            <Pie data={statusDistributionData} options={chartOptions} />
          </div>
        </div>

        {/* Refund Trends */}
        <div className="card lg:col-span-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Refund Trends
          </h3>
          <div className="h-64">
            <Bar data={refundTrendsData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
