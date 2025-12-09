import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAllProducts, getCategories } from '../data/products';
import ProductCard from '../components/ProductCard';
import LogoLoop from '../components/LogoLoop';
import TestimonialCarousel from '../components/TestimonialCarousel';
import LogoViroBrand from '../LogoViroBrand.jpg';
import CISA from '../CISA.png';
import ISEO from '../ISEO.png';
import Cyberlock from '../Cyberlock.png';
import LOCKVideo from '../LOCK.mp4';

const Home = () => {
  const featuredProducts = getAllProducts().slice(0, 6);
  const categories = getCategories().slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src={LOCKVideo} type="video/mp4" />
        </video>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-viro-dark-blue/80 to-viro-royal-blue/80 z-0"></div>
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Trusted Security Solutions
              <br />
              <span className="text-viro-gold">for Every Door</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Premium locks and security hardware for residential, commercial, and industrial applications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="bg-viro-gold text-viro-dark-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors inline-block"
              >
                View Products
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-viro-dark-blue transition-colors inline-block"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-viro-dark-blue mb-4">
              About VIRO LOCKS LTD
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
              VIRO LOCKS LTD is a leading manufacturer and supplier of premium security hardware,
              specializing in high-quality locks, padlocks, mortise locks, and security accessories.
              With decades of experience, we provide trusted security solutions for every door.
            </p>
            
            {/* Brand Logos Section */}
            <div className="mt-16">
              <h3 className="text-2xl font-heading font-semibold text-viro-dark-blue mb-8">
                Trusted Brands We Represent
              </h3>
              <div style={{ height: '120px', position: 'relative', overflow: 'hidden' }}>
                <LogoLoop
                  logos={[
                    { src: LogoViroBrand, alt: 'Viro', title: 'Viro' },
                    { src: CISA, alt: 'CISA', title: 'CISA' },
                    { src: ISEO, alt: 'ISEO', title: 'ISEO' },
                    { src: Cyberlock, alt: 'Cyber Lock', title: 'Cyber Lock' },
                  ]}
                  speed={80}
                  direction="left"
                  logoHeight={80}
                  gap={60}
                  hoverSpeed={20}
                  scaleOnHover
                  fadeOut
                  fadeOutColor="#ffffff"
                  ariaLabel="Trusted security brands"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="py-20 bg-viro-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-viro-dark-blue mb-4">
              Product Categories
            </h2>
            <p className="text-lg text-gray-600">
              Explore our comprehensive range of security solutions
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {categories.map((category) => (
              <motion.div
                key={category}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-lg p-6 shadow-md text-center hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="text-4xl mb-4 text-viro-gold">
                  <svg
                    className="w-12 h-12 mx-auto"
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
                </div>
                <h3 className="font-heading font-semibold text-viro-dark-blue">
                  {category}
                </h3>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block bg-viro-dark-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-viro-royal-blue transition-colors"
            >
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Best-Selling Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-viro-dark-blue mb-4">
              Best-Selling Locks
            </h2>
            <p className="text-lg text-gray-600">
              Our most popular security solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block bg-viro-gold text-viro-dark-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-viro-dark-blue via-viro-royal-blue to-viro-dark-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-200">
              Trusted by thousands of customers across East Africa
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: '50K+', label: 'Products Sold', icon: '🔒' },
              { number: '25+', label: 'Years Experience', icon: '⭐' },
              { number: '1000+', label: 'Happy Customers', icon: '😊' },
              { number: '500+', label: 'Product Varieties', icon: '📦' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center bg-viro-royal-blue/50 backdrop-blur-sm rounded-lg p-6 border border-white/10 hover:bg-viro-royal-blue/70 transition-all"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-5xl font-heading font-bold text-viro-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-200 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-viro-dark-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold mb-4">
              Why Choose VIRO LOCKS?
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: '🔒',
                title: 'High Security',
                description: 'Advanced security mechanisms and anti-tamper features'
              },
              {
                icon: '⚙️',
                title: 'Durability',
                description: 'Built to last with premium materials and construction'
              },
              {
                icon: '✅',
                title: 'Certified',
                description: 'Meets international quality and security standards'
              },
              {
                icon: '⏱️',
                title: 'Long Lifespan',
                description: 'Designed for years of reliable performance'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-viro-royal-blue rounded-lg p-6 text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-heading font-semibold mb-2 text-viro-gold">
                  {feature.title}
                </h3>
                <p className="text-gray-200">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-viro-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-viro-dark-blue mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-gray-600">
              Trusted by businesses and homeowners across East Africa
            </p>
          </motion.div>

          <TestimonialCarousel
            testimonials={[
              {
                name: 'John Kamau',
                role: 'Business Owner',
                text: 'VIRO LOCKS has been our trusted security partner for over 10 years. Their products are durable and reliable.',
                rating: 5
              },
              {
                name: 'Sarah Wanjiku',
                role: 'Homeowner',
                text: 'Excellent quality locks at competitive prices. The customer service is outstanding and they always deliver on time.',
                rating: 5
              },
              {
                name: 'David Ochieng',
                role: 'Facility Manager',
                text: 'We use VIRO LOCKS across all our commercial properties. The security solutions are top-notch and installation was seamless.',
                rating: 5
              },
              {
                name: 'Mary Achieng',
                role: 'Property Developer',
                text: 'As a property developer, I trust VIRO LOCKS for all my projects. The quality is consistent and the pricing is fair. Highly recommended!',
                rating: 5
              },
              {
                name: 'Peter Mwangi',
                role: 'Security Consultant',
                text: 'I recommend VIRO LOCKS to all my clients. Their products meet international standards and provide excellent security solutions.',
                rating: 5
              },
              {
                name: 'Grace Njeri',
                role: 'Retail Store Owner',
                text: 'We installed VIRO LOCKS in all our stores. The locks are robust and have withstood years of daily use without any issues.',
                rating: 5
              },
              {
                name: 'James Otieno',
                role: 'Hotel Manager',
                text: 'VIRO LOCKS provides the perfect balance of security and aesthetics for our hotel rooms. Our guests feel safe and secure.',
                rating: 5
              },
              {
                name: 'Lucy Wambui',
                role: 'School Administrator',
                text: 'We use VIRO LOCKS throughout our school campus. The installation was quick and the locks have been maintenance-free for years.',
                rating: 5
              },
              {
                name: 'Michael Kipchoge',
                role: 'Warehouse Manager',
                text: 'For industrial security needs, VIRO LOCKS is unmatched. Their heavy-duty locks protect our valuable inventory effectively.',
                rating: 5
              }
            ]}
            autoPlayInterval={5000}
          />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-viro-gold to-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-heading font-bold text-viro-dark-blue mb-4">
              Need Help Choosing the Right Lock?
            </h2>
            <p className="text-xl text-viro-dark-blue mb-8">
              Our experts are here to help you find the perfect security solution
            </p>
            <Link
              to="/contact"
              className="inline-block bg-viro-dark-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-viro-royal-blue transition-colors"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

