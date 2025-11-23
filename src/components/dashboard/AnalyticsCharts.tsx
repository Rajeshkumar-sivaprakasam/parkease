import { Line, Bar, Pie } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';
import { theme } from '../../theme';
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
  const { t } = useTranslation();

  // Booking Trends Line Chart
  const bookingTrendsData = {
    labels: analytics.bookingTrends.map((t) => t.date),
    datasets: [
      {
        label: t('dashboard.analytics.bookingTrends'),
        data: analytics.bookingTrends.map((t) => t.count),
        borderColor: theme.chart.bookingTrendLine,
        backgroundColor: `${theme.chart.bookingTrendLine}33`, // 20% opacity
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
        label: t('dashboard.analytics.refundTrends'),
        data: analytics.refundTrends.map((t) => t.amount),
        backgroundColor: `${theme.chart.refundBar}70`, // 70% opacity
        borderColor: theme.chart.refundBar,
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
        backgroundColor: theme.chart.statusDistribution,
        borderColor: theme.chart.statusDistribution,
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
        <div className={`card bg-gradient-to-br ${theme.cardBackgrounds.totalBookings.light} dark:${theme.cardBackgrounds.totalBookings.dark} text-white`}>
          <h3 className="text-sm font-semibold opacity-90 mb-1">{t('dashboard.analytics.totalBookings')}</h3>
          <p className="text-3xl font-bold">{analytics.totalBookings}</p>
        </div>
        <div className={`card bg-gradient-to-br ${theme.cardBackgrounds.activeBookings.light} dark:${theme.cardBackgrounds.activeBookings.dark} text-white`}>
          <h3 className="text-sm font-semibold opacity-90 mb-1">{t('dashboard.analytics.activeBookings')}</h3>
          <p className="text-3xl font-bold">{analytics.activeBookings}</p>
        </div>
        <div className={`card bg-gradient-to-br ${theme.cardBackgrounds.totalRevenue.light} dark:${theme.cardBackgrounds.totalRevenue.dark} text-white`}>
          <h3 className="text-sm font-semibold opacity-90 mb-1">{t('dashboard.analytics.totalRevenue')}</h3>
          <p className="text-3xl font-bold">{formatCurrency(analytics.totalRevenue)}</p>
        </div>
        <div className={`card bg-gradient-to-br ${theme.cardBackgrounds.totalRefunds.light} dark:${theme.cardBackgrounds.totalRefunds.dark} text-white`}>
          <h3 className="text-sm font-semibold opacity-90 mb-1">{t('dashboard.analytics.totalRefunds')}</h3>
          <p className="text-3xl font-bold">{formatCurrency(analytics.totalRefunds)}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Trends */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('dashboard.analytics.bookingTrends')}
          </h3>
          <div className="h-64">
            <Line data={bookingTrendsData} options={chartOptions} />
          </div>
        </div>

        {/* Status Distribution */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('dashboard.analytics.statusDistribution')}
          </h3>
          <div className="h-64">
            <Pie data={statusDistributionData} options={chartOptions} />
          </div>
        </div>

        {/* Refund Trends */}
        <div className="card lg:col-span-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('dashboard.analytics.refundTrends')}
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
