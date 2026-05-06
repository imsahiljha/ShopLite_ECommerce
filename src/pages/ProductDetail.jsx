import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch product details');
        }
        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="bg-red-50 text-red-600 p-6 rounded-lg text-center shadow-sm">
          <h2 className="text-xl font-bold mb-2">Product Not Found</h2>
          <Link to="/" className="text-indigo-600 hover:underline flex items-center justify-center gap-2 mt-4">
            <FiArrowLeft /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-300">
      <Link to="/" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium mb-8 transition-colors">
        <FiArrowLeft className="mr-2" /> Back to Products
      </Link>
      
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100 dark:border-gray-700">
        <div className="md:w-1/2 p-12 flex justify-center items-center bg-white dark:bg-gray-200">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain mix-blend-multiply"
          />
        </div>
        
        <div className="md:w-1/2 p-8 md:p-12 bg-gray-50 dark:bg-gray-800 flex flex-col justify-center border-l border-gray-100 dark:border-gray-700">
          <div className="text-sm text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest mb-3">
            {product.category}
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-black text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-500 px-3 py-1 rounded-full text-sm font-bold">
              ★ {product.rating?.rate} ({product.rating?.count} reviews)
            </div>
          </div>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>
          
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white py-4 px-8 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center justify-center gap-3 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 active:scale-[0.98]"
          >
            <FiShoppingCart size={22} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
