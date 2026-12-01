import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const existingProduct = useAppSelector((state) =>
    state.products.items.find((item) => item.id === Number(id))
  );

  const [product, setProduct] = useState<Product | null>(existingProduct || null);
  const [loading, setLoading] = useState(!existingProduct);

  useEffect(() => {
    if (!existingProduct && id) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => res.json())
        .then((data: Product) => {
          setProduct(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id, existingProduct]);

  if (loading) return <p className="text-center py-10">Đang tải chi tiết...</p>;
  if (!product) return <p className="text-center py-10">Không tìm thấy sản phẩm.</p>;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-4xl mx-auto">
      <Link to="/" className="text-blue-500 hover:underline mb-4 inline-block">
        ← Quay lại trang chủ
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-80 object-contain bg-white p-4 rounded"
        />
        <div>
          <span className="text-xs uppercase tracking-wider bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold mt-2 mb-4">{product.title}</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{product.description}</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6">
            ${product.price.toFixed(2)}
          </p>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    </div>
  );
};