import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppDispatch } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';

export const ProductCard = ({ product }: { product: Product }) => {
  const dispatch = useAppDispatch();

  return (
    <div className="border dark:border-gray-700 rounded-lg p-4 flex flex-col justify-between bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain mb-4 bg-white rounded p-2"
        />
        <h3 className="font-semibold text-gray-800 dark:text-white line-clamp-2 mb-2">
          {product.title}
        </h3>
      </Link>
      <div className="mt-auto pt-2 flex items-center justify-between">
        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
          ${product.price.toFixed(2)}
        </span>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded hover:bg-blue-700"
        >
          + Giỏ
        </button>
      </div>
    </div>
  );
};