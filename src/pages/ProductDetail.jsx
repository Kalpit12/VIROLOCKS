import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProductById } from '../data/products';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  if (!product) {
    return (
      <div className="min-h-screen bg-viro-light-grey py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold text-viro-dark-blue mb-4">
            Product Not Found
          </h2>
          <Link
            to="/products"
            className="inline-block bg-viro-gold text-viro-dark-blue px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    console.log('Quote Request:', {
      product: product.name,
      ...quoteForm
    });
    alert('Quote request submitted! We will contact you soon.');
    setQuoteForm({ name: '', email: '', phone: '', message: '' });
    setShowQuoteForm(false);
  };

  return (
    <div className="min-h-screen bg-viro-light-grey py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-viro-dark-blue hover:text-viro-gold transition-colors flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="h-96 bg-viro-light-grey rounded-lg flex items-center justify-center">
                <div className="text-center text-viro-dark-blue">
                  <svg
                    className="w-32 h-32 mx-auto mb-4"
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
                  <p className="text-lg font-medium">Product Image</p>
                </div>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4">
                <span className="inline-block bg-viro-gold text-viro-dark-blue px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  {product.category}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-viro-dark-blue mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                {product.description}
              </p>

              {/* Technical Specifications */}
              <div className="mb-6">
                <h3 className="text-xl font-heading font-semibold text-viro-dark-blue mb-3">
                  Technical Specifications
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Article Number:</strong> {product.artNo}</p>
                  <p><strong>Material:</strong> {product.material}</p>
                  <p><strong>Available Sizes:</strong> {product.sizes.join(', ')}</p>
                  <p><strong>Packing:</strong> {product.packing.join(', ')}</p>
                </div>
              </div>

              {/* Key Features */}
              <div className="mb-6">
                <h3 className="text-xl font-heading font-semibold text-viro-dark-blue mb-3">
                  Key Features
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>

              {/* Request Quote Button */}
              <button
                onClick={() => setShowQuoteForm(true)}
                className="w-full bg-viro-gold text-viro-dark-blue px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
              >
                Request a Quote
              </button>
            </motion.div>
          </div>
        </div>

        {/* Quote Form Modal */}
        {showQuoteForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg p-8 max-w-md w-full"
            >
              <h3 className="text-2xl font-heading font-bold text-viro-dark-blue mb-4">
                Request a Quote
              </h3>
              <form onSubmit={handleQuoteSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={quoteForm.name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-viro-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-viro-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-viro-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-viro-gold focus:outline-none"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-viro-gold text-viro-dark-blue px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowQuoteForm(false)}
                    className="flex-1 bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;

