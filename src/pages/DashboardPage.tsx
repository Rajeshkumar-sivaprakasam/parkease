import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

type TabType = 'dashboard' | 'bookings' | 'analytics' | 'profile';

const DashboardPage = () => {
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
    dispatch(showToast({ message: 'Logged out successfully', type: 'info' }));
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
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings' as TabType, label: 'My Bookings', icon: History },
    { id: 'analytics' as TabType, label: 'Analytics', icon: BarChart3 },
    { id: 'profile' as TabType, label: 'Profile', icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Available Parking Slots
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  Find and book your perfect parking spot
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">
                    Available
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm font-medium text-red-800 dark:text-red-200">
                    Booked
                  </span>
                </div>
              </div>
            </div>

            {slotsLoading ? (
              <Loading text="Loading parking slots..." />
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
                My Bookings
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                View and manage your parking bookings
              </p>
            </div>

            {bookingsLoading ? (
              <Loading text="Loading bookings..." />
            ) : bookings.length === 0 ? (
              <div className="text-center py-16">
                <Car className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">No bookings yet</p>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="btn-primary mt-4"
                >
                  Book a Parking Slot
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
                Analytics & Insights
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Track your booking history and refunds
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
                My Profile
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Manage your personal information and vehicle details
              </p>
            </div>
            <UserProfile />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950">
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
                <h1 className="text-2xl font-bold text-gradient">ParkEase</h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
              </div>
              <button onClick={handleLogout} className="btn-outline flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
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
