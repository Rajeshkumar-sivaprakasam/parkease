import React from 'react';
import { Palette, Sun, Moon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setColorTheme, toggleTheme } from '../../store/slices/uiSlice';
import type { ColorTheme } from '../../types';

const themes: { id: ColorTheme; name: string; color: string }[] = [
  { id: 'ocean', name: 'Ocean', color: 'bg-blue-500' },
  { id: 'forest', name: 'Forest', color: 'bg-green-500' },
  { id: 'sunset', name: 'Sunset', color: 'bg-orange-500' },
  { id: 'midnight', name: 'Midnight', color: 'bg-indigo-500' },
  { id: 'neon', name: 'Neon', color: 'bg-pink-500' },
];

const ThemeSwitcher: React.FC = () => {
  const dispatch = useAppDispatch();
  const { colorTheme, theme } = useAppSelector((state) => state.ui);
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="flex items-center gap-2">
      {/* Light/Dark Mode Toggle */}
      <button
        onClick={() => dispatch(toggleTheme())}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        ) : (
          <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        )}
      </button>

      {/* Color Theme Switcher */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Change Color Theme"
        >
          <Palette className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <div
              className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 z-50"
            >
              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Select Color Theme
              </div>
              {themes.map((themeOption) => (
                <button
                  key={themeOption.id}
                  onClick={() => {
                    dispatch(setColorTheme(themeOption.id));
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-2 flex items-center space-x-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                    colorTheme === themeOption.id ? 'bg-gray-50 dark:bg-gray-700/50' : ''
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full ${themeOption.color}`} />
                  <span className="text-sm text-gray-700 dark:text-gray-200">
                    {themeOption.name}
                  </span>
                  {colorTheme === themeOption.id && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500" />
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ThemeSwitcher;
