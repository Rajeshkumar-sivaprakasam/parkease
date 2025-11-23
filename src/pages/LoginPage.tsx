import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Lock, Mail, Car, Sparkles } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login } from '../store/slices/authSlice';
import { showToast } from '../store/slices/uiSlice';
import Loading from '../components/common/Loading';

const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      dispatch(showToast({ message: t('auth.login.fillAllFields'), type: 'error' }));
      return;
    }

    try {
      await dispatch(login(formData)).unwrap();
      dispatch(showToast({ message: t('auth.login.loginSuccess'), type: 'success' }));
      navigate('/dashboard');
    } catch (err: unknown) {
      const error = err as string;
      dispatch(showToast({ message: error || t('auth.login.loginFailed'), type: 'error' }));
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@parkingsystem.my',
      password: 'demo123',
    });
  };

  if (isLoading) {
    return <Loading fullScreen text={t('auth.login.loggingIn')} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-purple-500 to-secondary-500 p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo/Brand */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full mb-4">
            <Car className="w-8 h-8 text-white" />
            <h1 className="text-3xl font-bold text-white">{t('common.appName')}</h1>
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <p className="text-white/90 text-lg">{t('common.tagline')}</p>
        </div>

        {/* Login Card */}
        <div className="glass rounded-3xl shadow-2xl p-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-white mb-2">{t('auth.login.title')}</h2>
          <p className="text-white/80 mb-6">{t('auth.login.subtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="block text-white font-semibold text-sm">{t('auth.login.email')}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t('auth.login.emailPlaceholder')}
                  className="w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="block text-white font-semibold text-sm">{t('auth.login.password')}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder={t('auth.login.passwordPlaceholder')}
                  className="w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-lg text-white placeholder-white/60 focus:border-white focus:ring-2 focus:ring-white/50 transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-white text-primary-600 font-bold rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('auth.login.loginButton')}
            </button>

            {/* Demo Login Button */}
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all"
            >
              {t('auth.login.demoButton')}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500 rounded-lg">
              <p className="text-white text-sm">{error}</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-white/60 text-sm">
              {t('auth.login.noAccount')}{' '}
              <Link to="/signup" className="text-white font-semibold hover:underline">
                {t('auth.login.signupLink')}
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

export default LoginPage;
