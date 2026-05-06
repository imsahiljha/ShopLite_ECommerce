import { useContext } from 'react';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { CartContext } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 py-6 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="w-24 h-24 flex-shrink-0 bg-white dark:bg-gray-200 rounded-lg p-2 border border-gray-100 dark:border-gray-700">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain mix-blend-multiply"
        />
      </div>
      
      <div className="flex-grow flex flex-col items-center sm:items-start text-center sm:text-left w-full sm:w-auto">
        <h3 className="text-gray-800 dark:text-gray-100 font-semibold mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-indigo-600 dark:text-indigo-400 font-bold mb-4 sm:mb-0">${item.price.toFixed(2)}</p>
      </div>
      
      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
        <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700">
          <button
            onClick={() => updateQuantity(item.id, -1)}
            className="p-2 text-gray-500 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-l-lg transition-colors"
          >
            <FiMinus size={16} />
          </button>
          <span className="w-12 text-center font-medium text-gray-700 dark:text-gray-200">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, 1)}
            className="p-2 text-gray-500 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-r-lg transition-colors"
          >
            <FiPlus size={16} />
          </button>
        </div>
        
        <div className="text-right sm:w-24">
          <p className="font-bold text-gray-900 dark:text-white">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
        
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors ml-2"
          aria-label="Remove item"
        >
          <FiTrash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
