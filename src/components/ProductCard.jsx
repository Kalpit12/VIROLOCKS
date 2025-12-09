import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      <Link to={`/products/${product.id}`}>
        {/* Product Image Placeholder */}
        <div className="h-48 bg-viro-light-grey flex items-center justify-center">
          <div className="text-center text-viro-dark-blue">
            <svg
              className="w-16 h-16 mx-auto mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <p className="text-sm font-medium">Product Image</p>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-xl font-heading font-semibold text-viro-dark-blue mb-2 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-viro-gold bg-viro-light-grey px-2 py-1 rounded">
              {product.category}
            </span>
            <span className="text-sm text-gray-500">Art: {product.artNo.split(' / ')[0]}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;

