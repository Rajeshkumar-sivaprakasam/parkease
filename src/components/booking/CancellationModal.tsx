import { useState } from 'react';
import { AlertTriangle, DollarSign, Clock, CheckCircle } from 'lucide-react';
import Modal from '../common/Modal';
import type { Booking } from '../../types';
import { calculateRefundLocally } from '../../services/bookingService';
import { formatCurrency, formatDateDistance } from '../../utils/formatters';

interface CancellationModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking;
  onConfirm: (reason: string) => void;
  isLoading: boolean;
}

const CANCELLATION_REASONS = [
  'Change of plans',
  'Found alternative parking',
  'Vehicle not available',
  'Emergency situation',
  'Duplicate booking',
  'Price too high',
  'Other',
];

const CancellationModal = ({
  isOpen,
  onClose,
  booking,
  onConfirm,
  isLoading,
}: CancellationModalProps) => {
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  
  const refundInfo = (isOpen && booking) ? calculateRefundLocally(booking) : null;

  const handleConfirm = () => {
    const reason = selectedReason === 'Other' ? customReason : selectedReason;
    if (reason.trim()) {
      onConfirm(reason);
    }
  };

  const canProceed = selectedReason && (selectedReason !== 'Other' || customReason.trim());

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cancel Booking" maxWidth="max-w-xl">
      <div className="p-6 space-y-6">
        {/* Booking Info */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Booking Details</h3>
          <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
            <p>
              <span className="font-medium">Slot:</span> {booking.slotNumber} - {booking.location}
            </p>
            <p>
              <span className="font-medium">Start Time:</span>{' '}
              {formatDateDistance(booking.startTime)}
            </p>
            <p>
              <span className="font-medium">Amount Paid:</span>{' '}
              {formatCurrency(booking.totalAmount)}
            </p>
          </div>
        </div>

        {/* Refund Calculation */}
        {refundInfo && (
          <div className={`rounded-lg p-4 border-2 ${
            refundInfo.canCancel
              ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
              : 'bg-red-50 dark:bg-red-900/20 border-red-500'
          }`}>
            <div className="flex items-start gap-3">
              {refundInfo.canCancel ? (
                <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <h4 className={`font-semibold mb-2 ${
                  refundInfo.canCancel
                    ? 'text-blue-900 dark:text-blue-100'
                    : 'text-red-900 dark:text-red-100'
                }`}>
                  Refund Information
                </h4>
                <p className={`text-sm mb-3 ${
                  refundInfo.canCancel
                    ? 'text-blue-700 dark:text-blue-300'
                    : 'text-red-700 dark:text-red-300'
                }`}>
                  {refundInfo.message}
                </p>
                
                {refundInfo.canCancel && (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Time until start</p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {refundInfo.hoursUntilStart.toFixed(1)} hours
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Refund Amount</p>
                        <p className="font-bold text-lg text-green-600 dark:text-green-400">
                          {formatCurrency(refundInfo.refundAmount)}
                        </p>
                        <p className="text-xs text-gray-500">({refundInfo.refundPercentage}%)</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Non-refundable Warning */}
        {!booking.isRefundable && refundInfo?.canCancel && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                  Non-Refundable Booking
                </h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  This booking was marked as non-refundable. You will not receive any refund even if
                  you cancel now.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Reason Selection */}
        {refundInfo?.canCancel && (
          <div className="space-y-3">
            <label className="block font-semibold text-gray-900 dark:text-white">
              Reason for Cancellation *
            </label>
            <select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              className="input"
            >
              <option value="">Select a reason...</option>
              {CANCELLATION_REASONS.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>

            {selectedReason === 'Other' && (
              <textarea
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Please specify your reason..."
                rows={3}
                className="input"
              />
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button onClick={onClose} className="btn-outline flex-1" disabled={isLoading}>
            Go Back
          </button>
          {refundInfo?.canCancel && (
            <button
              onClick={handleConfirm}
              disabled={!canProceed || isLoading}
              className="btn-danger flex-1"
            >
              {isLoading ? 'Processing...' : 'Confirm Cancellation'}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default CancellationModal;
