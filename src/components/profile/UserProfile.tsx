import { useState } from 'react';
import { User, Mail, Phone, Car, Edit2, Save, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { updateProfile } from '../../store/slices/authSlice';
import { showToast } from '../../store/slices/uiSlice';

const UserProfile = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { user, isLoading } = useAppSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    plateNumber: user?.vehicleDetails.plateNumber || '',
    model: user?.vehicleDetails.model || '',
    color: user?.vehicleDetails.color || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(
        updateProfile({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          vehicleDetails: {
            plateNumber: formData.plateNumber,
            model: formData.model,
            color: formData.color,
          },
        } as any)
      ).unwrap();
      dispatch(
        showToast({
          message: t('dashboard.profile.updateSuccess'),
          type: 'success',
        })
      );
      setIsEditing(false);
    } catch (error: unknown) {
      const err = error as string;
      dispatch(
        showToast({
          message: err || t('dashboard.profile.updateFailed'),
          type: 'error',
        })
      );
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      plateNumber: user?.vehicleDetails.plateNumber || '',
      model: user?.vehicleDetails.model || '',
      color: user?.vehicleDetails.color || '',
    });
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <div className="card-gradient">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dashboard.profile.title')}</h2>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="btn-outline flex items-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            {t('common.edit')} {t('dashboard.profile.title')}
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="px-4 py-2 rounded-lg border-2 border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              {t('common.cancel')}
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {t('common.save')} {t('common.submit')}
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary-500" />
            {t('dashboard.profile.personalInfo')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('dashboard.profile.name')}
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">{user.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Mail className="w-4 h-4 inline mr-1" />
                {t('dashboard.profile.email')}
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input"
                />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">{user.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Phone className="w-4 h-4 inline mr-1" />
                {t('dashboard.profile.phone')}
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="input"
                />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">{user.phone}</p>
              )}
            </div>
          </div>
        </div>

        {/* Vehicle Details */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Car className="w-5 h-5 text-primary-500" />
            {t('dashboard.profile.vehicleInfo')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('dashboard.profile.plateNumber')}
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
                  className="input"
                  placeholder="ABC 1234"
                />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium font-mono text-lg">
                  {user.vehicleDetails.plateNumber}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('dashboard.profile.model')}
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  className="input"
                  placeholder="Toyota Camry"
                />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">{user.vehicleDetails.model}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('dashboard.profile.color')}
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="input"
                  placeholder="Silver"
                />
              ) : (
                <p className="text-gray-900 dark:text-white font-medium">{user.vehicleDetails.color}</p>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;
