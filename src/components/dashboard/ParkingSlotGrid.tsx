import { MapPin, DollarSign, Car } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ParkingSlot } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { motion } from 'framer-motion';

interface ParkingSlotGridProps {
  slots: ParkingSlot[];
  onSlotSelect: (slot: ParkingSlot) => void;
  selectedSlotId?: string;
}

const ParkingSlotGrid = ({ slots, onSlotSelect, selectedSlotId }: ParkingSlotGridProps) => {
  const { t } = useTranslation();
  const getSlotStyle = (status: ParkingSlot['status']) => {
    switch (status) {
      case 'available':
        return 'slot-available cursor-pointer';
      case 'booked':
        return 'slot-booked';
      case 'reserved':
        return 'slot-reserved cursor-pointer';
      case 'maintenance':
        return 'bg-gray-400 text-white cursor-not-allowed';
      default:
        return 'bg-gray-200';
    }
  };

  const getStatusLabel = (status: ParkingSlot['status']) => {
    const statusMap: Record<ParkingSlot['status'], string> = {
      available: t('dashboard.parkingSlots.available'),
      booked: t('dashboard.parkingSlots.booked'),
      reserved: t('dashboard.parkingSlots.reserved'),
      maintenance: t('dashboard.parkingSlots.maintenance'),
    };
    return statusMap[status] || status;
  };

  if (slots.length === 0) {
    return (
      <div className="text-center py-16">
        <Car className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400 text-lg">{t('dashboard.parkingSlots.loading')}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {slots.map((slot, index) => (
        <motion.div
          key={slot.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => {
            if (slot.status === 'available' || slot.status === 'reserved') {
              onSlotSelect(slot);
            }
          }}
          className={`
            ${getSlotStyle(slot.status)}
            ${selectedSlotId === slot.id ? 'ring-4 ring-primary-500 ring-offset-2' : ''}
            rounded-xl p-5 relative overflow-hidden
          `}
        >
          {/* Status Badge */}
          <div className="absolute top-2 right-2">
            <span
              className={`text-xs font-bold px-2 py-1 rounded-full ${
                slot.status === 'available'
                  ? 'bg-white/30'
                  : slot.status === 'reserved'
                  ? 'bg-black/20'
                  : 'bg-white/20'
              }`}
            >
              {getStatusLabel(slot.status)}
            </span>
          </div>

          {/* Slot Number */}
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1">
              <Car className="w-5 h-5" />
              <h3 className="text-xl font-bold">{slot.slotNumber}</h3>
            </div>
            <p className="text-sm opacity-90">{t('dashboard.parkingSlots.floor')} {slot.floor}</p>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4" />
            <span className="text-sm opacity-90">{slot.location}</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 text-lg font-bold">
            <DollarSign className="w-5 h-5" />
            <span>{formatCurrency(slot.pricePerHour)}/hr</span>
          </div>

          {/* Features */}
          {slot.features.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {slot.features.slice(0, 2).map((feature, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-0.5 bg-white/20 rounded-full"
                >
                  {feature}
                </span>
              ))}
              {slot.features.length > 2 && (
                <span className="text-xs px-2 py-0.5 bg-white/20 rounded-full">
                  +{slot.features.length - 2}
                </span>
              )}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default ParkingSlotGrid;
