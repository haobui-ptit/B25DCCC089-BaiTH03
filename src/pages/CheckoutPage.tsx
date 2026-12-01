import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { clearCart, selectCartItems, selectTotalPrice } from '../features/cart/cartSlice';
import { useAuth } from '../contexts/AuthContext';

export const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectTotalPrice);
  const { user } = useAuth();
  const [isOrdered, setIsOrdered] = useState(false);

  const handleOrder = () => {
    dispatch(clearCart());
    setIsOrdered(true);
  };

  if (isOrdered) {
    return (
      <div className="max-w-md mx-auto text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-green-600 mb-2">🎉 Đặt hàng thành công!</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Cảm ơn {user?.username} đã mua sắm tại ShopMini.
        </p>
        <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Xác nhận thanh toán</h1>
      <p className="mb-4 text-sm text-gray-500">Người nhận: <strong>{user?.username}</strong></p>
      
      <div className="border-t border-b dark:border-gray-700 py-4 my-4 space-y-2">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="flex justify-between text-sm">
            <span className="truncate max-w-xs">{product.title} (x{quantity})</span>
            <span>${(product.price * quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between font-bold text-lg mb-6">
        <span>Tổng cộng:</span>
        <span className="text-blue-600">${totalPrice.toFixed(2)}</span>
      </div>

      <button
        onClick={handleOrder}
        disabled={items.length === 0}
        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400"
      >
        Đặt hàng
      </button>
    </div>
  );
};