import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { hideToast } from '../../store/slices/uiSlice';

const Toast = () => {
  const dispatch = useAppDispatch();
  const { toastMessage, toastType } = useAppSelector((state) => state.ui);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, dispatch]);

  if (!toastMessage || !toastType) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };

  const styles = {
    success: 'bg-success text-white border-success-dark',
    error: 'bg-error text-white border-error-dark',
    warning: 'bg-warning text-gray-900 border-warning-dark',
    info: 'bg-primary-500 text-white border-primary-700',
  };

  return (
    <div className="fixed top-4 right-4 z-[9999] animate-slide-down">
      <div
        className={`${styles[toastType]} flex items-center gap-3 px-6 py-4 rounded-lg shadow-2xl border-l-4 min-w-[300px] max-w-md`}
      >
        <div className="flex-shrink-0">{icons[toastType]}</div>
        <p className="flex-1 font-medium">{toastMessage}</p>
        <button
          onClick={() => dispatch(hideToast())}
          className="flex-shrink-0 hover:opacity-70 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
