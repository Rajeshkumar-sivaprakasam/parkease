import { useState } from 'react';
import { MapPin, Calendar, Clock, DollarSign, X, CheckCircle, AlertCircle } from 'lucide-react';
import type { Booking } from '../../types';
import { formatCurrency, formatDate, formatDateDistance } from '../../utils/formatters';
import CancellationModal from './CancellationModal';
import { useAppDispatch } from '../../store/hooks';
import { cancelBooking } from '../../store/slices/bookingSlice';
import { showToast } from '../../store/slices/uiSlice';
import { calculateRefundLocally } from '../../services/bookingService';

interface BookingCardProps {
  booking: Booking;
}

const BookingCard = ({ booking }: BookingCardProps) => {
  const dispatch = useAppDispatch();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const statusConfig = {
    active: {
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-800 dark:text-green-200',
      border: 'border-green-500',
      icon: <CheckCircle className="w-4 h-4" />,
      label: 'Active',
    },
    completed: {
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-800 dark:text-blue-200',
      border: 'border-blue-500',
      icon: <CheckCircle className="w-4 h-4" />,
      label: 'Completed',
    },
    cancelled: {
      bg: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-800 dark:text-red-200',
      border: 'border-red-500',
      icon: <X className="w-4 h-4" />,
      label: 'Cancelled',
    },
  };

  const config = statusConfig[booking.status];

  const refundInfo = booking.status === 'active' ? calculateRefundLocally(booking) : null;

  const handleCancelClick = () => {
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async (reason: string) => {
    setIsCancelling(true);
    try {
      await dispatch(cancelBooking({ bookingId: booking.id, reason })).unwrap();
      dispatch(
        showToast({
          message: 'Booking cancelled successfully!',
          type: 'success',
        })
      );
      setShowCancelModal(false);
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || 'Failed to cancel booking',
          type: 'error',
        })
      );
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <>
      <div className="card-gradient hover-lift border-l-4 border-primary-500">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {booking.slotNumber}
            </h3>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{booking.location}</span>
            </div>
          </div>
          <span
            className={`badge ${config.bg} ${config.text} border-2 ${config.border} flex items-center gap-1`}
          >
            {config.icon}
            {config.label}
          </span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
              <Calendar className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Start Time</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {formatDate(booking.startTime, 'PPp')}
              </p>
              <p className="text-xs text-gray-500">{formatDateDistance(booking.startTime)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">End Time</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {formatDate(booking.endTime, 'PPp')}
              </p>
            </div>
          </div>
        </div>

        {/* Amount */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-950 dark:to-purple-950 rounded-lg mb-4">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span className="font-semibold text-gray-700 dark:text-gray-300">Total Amount</span>
          </div>
          <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {formatCurrency(booking.totalAmount)}
          </span>
        </div>

        {/* Cancellation Info */}
        {booking.status === 'cancelled' && booking.cancellation && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
            <p className="text-sm text-red-800 dark:text-red-200 mb-1">
              <span className="font-semibold">Cancelled:</span>{' '}
              {formatDateDistance(booking.cancellation.timestamp)}
            </p>
            <p className="text-sm text-red-700 dark:text-red-300">
              <span className="font-semibold">Reason:</span> {booking.cancellation.reason}
            </p>
            {booking.cancellation.refundAmount > 0 && (
              <p className="text-sm text-red-700 dark:text-red-300">
                <span className="font-semibold">Refund:</span>{' '}
                {formatCurrency(booking.cancellation.refundAmount)} ({booking.cancellation.refundStatus})
              </p>
            )}
          </div>
        )}

        {/* Non-refundable Badge */}
        {!booking.isRefundable && booking.status === 'active' && (
          <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400 text-sm mb-4">
            <AlertCircle className="w-4 h-4" />
            <span className="font-medium">Non-refundable booking</span>
          </div>
        )}

        {/* Actions */}
        {booking.status === 'active' && (
          <button
            onClick={handleCancelClick}
            disabled={!refundInfo?.canCancel}
            className={`w-full py-3 rounded-lg font-semibold transition-all ${
              refundInfo?.canCancel
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
            }`}
          >
            {refundInfo?.canCancel
              ? 'Cancel Booking'
              : 'Cannot cancel (within 2 hours of start)'}
          </button>
        )}
      </div>

      <CancellationModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        booking={booking}
        onConfirm={handleConfirmCancel}
        isLoading={isCancelling}
      />
    </>
  );
};

export default BookingCard;
