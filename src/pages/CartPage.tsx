import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  selectCartItems,
  selectTotalPrice,
  removeFromCart,
  updateQuantity,
} from '../features/cart/cartSlice';

export const CartPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectTotalPrice);

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4">Giỏ hàng trống</h2>
        <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng của bạn</h1>
      <div className="space-y-4">
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-4">
              <img src={product.image} alt={product.title} className="w-16 h-16 object-contain bg-white p-1 rounded" />
              <div>
                <h3 className="font-semibold line-clamp-1">{product.title}</h3>
                <p className="text-blue-600 font-bold">${product.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch(updateQuantity({ id: product.id, quantity: quantity - 1 }))}
                className="px-2.5 py-1 border rounded dark:border-gray-600"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => dispatch(updateQuantity({ id: product.id, quantity: quantity + 1 }))}
                className="px-2.5 py-1 border rounded dark:border-gray-600"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeFromCart(product.id))}
                className="text-red-500 ml-4 hover:underline text-sm"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm flex justify-between items-center">
        <div>
          <span className="text-gray-500">Tổng thanh toán:</span>
          <p className="text-2xl font-bold text-blue-600">${totalPrice.toFixed(2)}</p>
        </div>
        <Link
          to="/checkout"
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
        >
          Tiến hành thanh toán
        </Link>
      </div>
    </div>
  );
};