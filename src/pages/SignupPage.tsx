import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Lock, Mail, Car, Sparkles, User, Phone, Hash, Palette as PaletteIcon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { register } from '../store/slices/authSlice';
import { showToast } from '../store/slices/uiSlice';
import Loading from '../components/common/Loading';

const SignupPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    plateNumber: '',
    vehicleModel: '',
    vehicleColor: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = t('auth.signup.validation.nameRequired');
    if (!formData.email.trim()) {
      newErrors.email = t('auth.signup.validation.emailRequired');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('auth.signup.validation.emailInvalid');
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t('auth.signup.validation.phoneRequired');
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = t('auth.signup.validation.phoneInvalid');
    }
    if (!formData.password) {
      newErrors.password = t('auth.signup.validation.passwordRequired');
    } else if (formData.password.length < 6) {
      newErrors.password = t('auth.signup.validation.passwordTooShort');
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('auth.signup.validation.passwordMismatch');
    }
    if (!formData.plateNumber.trim()) newErrors.plateNumber = t('auth.signup.validation.plateRequired');
    if (!formData.vehicleModel.trim()) newErrors.vehicleModel = t('auth.signup.validation.modelRequired');
    if (!formData.vehicleColor.trim()) newErrors.vehicleColor = t('auth.signup.validation.colorRequired');

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      dispatch(showToast({ message: t('auth.signup.fixErrors'), type: 'error' }));
      return;
    }

    try {
      await dispatch(
        register({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          vehicleDetails: {
            plateNumber: formData.plateNumber,
            model: formData.vehicleModel,
            color: formData.vehicleColor,
          },
        })
      ).unwrap();
      dispatch(showToast({ message: t('auth.signup.registrationSuccess'), type: 'success' }));
      navigate('/login');
    } catch (err: unknown) {
      const error = err as string;
      dispatch(showToast({ message: error || t('auth.signup.registrationFailed'), type: 'error' }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  if (isLoading) {
    return <Loading fullScreen text={t('auth.signup.creatingAccount')} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-purple-500 to-secondary-500 p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Logo/Brand */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full mb-4">
            <Car className="w-8 h-8 text-white" />
            <h1 className="text-3xl font-bold text-white">{t('common.appName')}</h1>
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <p className="text-white/90 text-lg">{t('auth.signup.joinTagline')}</p>
        </div>

        {/* Signup Card */}
        <div className="glass rounded-3xl shadow-2xl p-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-white mb-2">{t('auth.signup.title')}</h2>
          <p className="text-white/80 mb-6">{t('auth.signup.subtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-2">
                <label className="block text-white font-semibold text-sm">{t('auth.signup.fullName')}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('auth.signup.namePlaceholder')}
                    className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                      errors.name ? 'border-red-500' : 'border-white/30'
                    } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                  />
                </div>
                {errors.name && <p className="text-red-300 text-sm">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block text-white font-semibold text-sm">{t('auth.signup.email')}</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('auth.signup.emailPlaceholder')}
                    className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                      errors.email ? 'border-red-500' : 'border-white/30'
                    } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                  />
                </div>
                {errors.email && <p className="text-red-300 text-sm">{errors.email}</p>}
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="block text-white font-semibold text-sm">{t('auth.signup.phone')}</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t('auth.signup.phonePlaceholder')}
                  className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                    errors.phone ? 'border-red-500' : 'border-white/30'
                  } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                />
              </div>
              {errors.phone && <p className="text-red-300 text-sm">{errors.phone}</p>}
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Password */}
              <div className="space-y-2">
                <label className="block text-white font-semibold text-sm">{t('auth.signup.password')}</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={t('auth.signup.passwordPlaceholder')}
                    className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                      errors.password ? 'border-red-500' : 'border-white/30'
                    } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                  />
                </div>
                {errors.password && <p className="text-red-300 text-sm">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="block text-white font-semibold text-sm">{t('auth.signup.confirmPassword')}</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder={t('auth.signup.confirmPasswordPlaceholder')}
                    className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                      errors.confirmPassword ? 'border-red-500' : 'border-white/30'
                    } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-300 text-sm">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="pt-4 border-t border-white/20">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Car className="w-5 h-5" />
                {t('auth.signup.vehicleInfo')}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Plate Number */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold text-sm">{t('auth.signup.plateNumber')}</label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="text"
                      name="plateNumber"
                      value={formData.plateNumber}
                      onChange={handleChange}
                      placeholder={t('auth.signup.plateNumberPlaceholder')}
                      className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                        errors.plateNumber ? 'border-red-500' : 'border-white/30'
                      } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                    />
                  </div>
                  {errors.plateNumber && <p className="text-red-300 text-sm">{errors.plateNumber}</p>}
                </div>

                {/* Vehicle Model */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold text-sm">{t('auth.signup.model')}</label>
                  <div className="relative">
                    <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="text"
                      name="vehicleModel"
                      value={formData.vehicleModel}
                      onChange={handleChange}
                      placeholder={t('auth.signup.modelPlaceholder')}
                      className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                        errors.vehicleModel ? 'border-red-500' : 'border-white/30'
                      } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                    />
                  </div>
                  {errors.vehicleModel && <p className="text-red-300 text-sm">{errors.vehicleModel}</p>}
                </div>

                {/* Vehicle Color */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold text-sm">{t('auth.signup.color')}</label>
                  <div className="relative">
                    <PaletteIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="text"
                      name="vehicleColor"
                      value={formData.vehicleColor}
                      onChange={handleChange}
                      placeholder={t('auth.signup.colorPlaceholder')}
                      className={`w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 ${
                        errors.vehicleColor ? 'border-red-500' : 'border-white/30'
                      } rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all`}
                    />
                  </div>
                  {errors.vehicleColor && <p className="text-red-300 text-sm">{errors.vehicleColor}</p>}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-white text-primary-600 font-bold rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {t('auth.signup.createButton')}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500 rounded-lg">
              <p className="text-white text-sm">{error}</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-white/60 text-sm">
              {t('auth.signup.haveAccount')}{' '}
              <Link to="/login" className="text-white font-semibold hover:underline">
                {t('auth.signup.signinLink')}
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-white/70 text-sm">
          <p>{t('common.copyright')}</p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
