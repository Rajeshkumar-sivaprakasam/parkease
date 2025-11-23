import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  Car,
  History,
  BarChart3,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import { fetchParkingSlots } from '../store/slices/parkingSlotsSlice';
import { fetchBookings } from '../store/slices/bookingSlice';
import { showToast } from '../store/slices/uiSlice';
import ParkingSlotGrid from '../components/dashboard/ParkingSlotGrid';
import BookingCard from '../components/booking/BookingCard';
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts';
import UserProfile from '../components/profile/UserProfile';
import Loading from '../components/common/Loading';
import type { ParkingSlot, BookingAnalytics } from '../types';
import ThemeSwitcher from '../components/common/ThemeSwitcher';
import LanguageSwitcher from '../components/common/LanguageSwitcher';

type TabType = 'dashboard' | 'bookings' | 'analytics' | 'profile';

const DashboardPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { filteredSlots, isLoading: slotsLoading } = useAppSelector((state) => state.parkingSlots);
  const { bookings, isLoading: bookingsLoading } = useAppSelector((state) => state.bookings);
  
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      dispatch(fetchParkingSlots());
      dispatch(fetchBookings());
    }
  }, [isAuthenticated, navigate, dispatch]);

  const handleLogout = async () => {
    await dispatch(logout());
    dispatch(showToast({ message: t('common.logout') + ' ' + t('toast.success').toLowerCase(), type: 'info' }));
    navigate('/login');
  };

  // Mock analytics data (in production, fetch from API)
  const mockAnalytics: BookingAnalytics = {
    totalBookings: bookings.length,
    activeBookings: bookings.filter((b) => b.status === 'active').length,
    completedBookings: bookings.filter((b) => b.status === 'completed').length,
    cancelledBookings: bookings.filter((b) => b.status === 'cancelled').length,
    totalRevenue: bookings.reduce((sum, b) => sum + b.totalAmount, 0),
    totalRefunds: bookings.reduce(
      (sum, b) => sum + (b.cancellation?.refundAmount || 0),
      0
    ),
    averageBookingDuration: 2.5,
    bookingTrends: [
      { date: '2024-11-01', count: 12 },
      { date: '2024-11-08', count: 18 },
      { date: '2024-11-15', count: 15 },
      { date: '2024-11-22', count: 20 },
    ],
    refundTrends: [
      { date: '2024-11-01', amount: 150 },
      { date: '2024-11-08', amount: 200 },
      { date: '2024-11-15', amount: 100 },
      { date: '2024-11-22', amount: 250 },
    ],
    statusDistribution: [
      {
        status: 'Active',
        count: bookings.filter((b) => b.status === 'active').length,
        percentage: 0,
      },
      {
        status: 'Completed',
        count: bookings.filter((b) => b.status === 'completed').length,
        percentage: 0,
      },
      {
        status: 'Cancelled',
        count: bookings.filter((b) => b.status === 'cancelled').length,
        percentage: 0,
      },
    ],
  };

  const tabs = [
    { id: 'dashboard' as TabType, label: t('dashboard.tabs.dashboard'), icon: LayoutDashboard },
    { id: 'bookings' as TabType, label: t('dashboard.tabs.bookings'), icon: History },
    { id: 'analytics' as TabType, label: t('dashboard.tabs.analytics'), icon: BarChart3 },
    { id: 'profile' as TabType, label: t('dashboard.tabs.profile'), icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('dashboard.parkingSlots.title')}
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('dashboard.parkingSlots.subtitle')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">
                    {t('dashboard.parkingSlots.available')}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm font-medium text-red-800 dark:text-red-200">
                    {t('dashboard.parkingSlots.booked')}
                  </span>
                </div>
              </div>
            </div>

            {slotsLoading ? (
              <Loading text={t('dashboard.parkingSlots.loading')} />
            ) : (
              <ParkingSlotGrid
                slots={filteredSlots}
                onSlotSelect={setSelectedSlot}
                selectedSlotId={selectedSlot?.id}
              />
            )}
          </div>
        );

      case 'bookings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {t('dashboard.bookings.title')}
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                {t('dashboard.bookings.subtitle')}
              </p>
            </div>

            {bookingsLoading ? (
              <Loading text={t('dashboard.bookings.loading')} />
            ) : bookings.length === 0 ? (
              <div className="text-center py-16">
                <Car className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">{t('dashboard.bookings.noBookings')}</p>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="btn-primary mt-4"
                >
                  {t('dashboard.bookings.bookSlot')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {bookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {t('dashboard.analytics.title')}
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                {t('dashboard.analytics.subtitle')}
              </p>
            </div>
            <AnalyticsCharts analytics={mockAnalytics} />
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {t('dashboard.profile.title')}
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                {t('dashboard.profile.subtitle')}
              </p>
            </div>
            <UserProfile />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center gap-2">
                <Car className="w-8 h-8 text-primary-500" />
                <h1 className="text-2xl font-bold text-gradient">{t('common.appName')}</h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <ThemeSwitcher />
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
              </div>
              <button onClick={handleLogout} className="btn-outline flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{t('common.logout')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside
            className={`${
              sidebarOpen ? 'block' : 'hidden'
            } lg:block w-64 flex-shrink-0`}
          >
            <nav className="card sticky top-24">
              <ul className="space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
            <div className="animate-fade-in">{renderContent()}</div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
