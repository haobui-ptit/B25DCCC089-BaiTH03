import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useAppSelector } from '../app/hooks';
import { selectTotalQuantity } from '../features/cart/cartSlice';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const totalQuantity = useAppSelector(selectTotalQuantity);

  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-gray-900 shadow-md px-6 py-4 flex justify-between items-center transition-colors">
      <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        ShopMini
      </Link>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="px-3 py-1.5 rounded border border-gray-300 dark:border-gray-700 text-sm dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {theme === 'light' ? '🌙 Tối' : '☀️ Sáng'}
        </button>

        <Link to="/cart" className="relative font-medium dark:text-white hover:text-blue-600">
          🛒 Giỏ hàng ({totalQuantity})
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold dark:text-gray-200">Hi, {user.username}</span>
            <button
              onClick={logout}
              className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Đăng xuất
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700"
          >
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
};