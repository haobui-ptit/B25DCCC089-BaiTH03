import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-gray-400 mb-4">404</h1>
      <p className="text-xl mb-6">Trang bạn tìm kiếm không tồn tại.</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
        Quay về trang chủ
      </Link>
    </div>
  );
};