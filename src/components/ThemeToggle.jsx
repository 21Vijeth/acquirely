// src/components/ThemeToggle.jsx
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';

const ThemeToggle = ({ theme, setTheme }) => {
  const options = [
    { name: 'light', icon: FiSun },
    { name: 'dark', icon: FiMoon },
    { name: 'system', icon: FiMonitor },
  ];

  return (
    <div className="flex items-center p-1 bg-gray-200 dark:bg-gray-700 rounded-full">
      {options.map(option => {
        const Icon = option.icon;
        const isActive = theme === option.name;
        return (
          <button
            key={option.name}
            onClick={() => setTheme(option.name)}
            className={`p-2 rounded-full transition-colors ${
              isActive ? 'bg-white dark:bg-dark shadow' : 'hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
            aria-label={`Switch to ${option.name} theme`}
          >
            <Icon className={`h-4 w-4 ${isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`} />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;