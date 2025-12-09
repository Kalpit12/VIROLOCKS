import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LogoLoop from '../components/LogoLoop';
import LogoViroBrand from '../LogoViroBrand.jpg';
import CISA from '../CISA.png';
import ISEO from '../ISEO.png';
import Cyberlock from '../Cyberlock.png';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-viro-dark-blue to-viro-royal-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              About VIRO LOCKS LTD
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Leading the industry in premium security solutions since our inception
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-heading font-bold text-viro-dark-blue mb-6">
              Company Overview
            </h2>
            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                VIRO LOCKS LTD is a premier manufacturer and supplier of high-quality security hardware,
                specializing in locks, padlocks, mortise locks, and security accessories. With our headquarters
                in Nairobi, Kenya, we serve customers across East Africa and beyond.
              </p>
              <p>
                Our commitment to excellence and innovation has made us a trusted name in the security industry.
                We understand that security is not just about protection—it's about peace of mind. That's why
                every product we manufacture undergoes rigorous quality testing to ensure it meets the highest
                standards of durability, reliability, and security.
              </p>
              <p>
                From residential homes to commercial buildings and industrial facilities, VIRO LOCKS provides
                security solutions that you can trust. Our extensive product range covers every security need,
                from basic padlocks to advanced electronic access control systems.
              </p>
            </div>
          </motion.div>
          
          {/* Brand Logos Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-heading font-semibold text-viro-dark-blue mb-4">
                Trusted Brands We Represent
              </h3>
              <p className="text-gray-600">
                We partner with leading security brands to bring you the best solutions
              </p>
            </div>
            <div style={{ height: '140px', position: 'relative', overflow: 'hidden' }}>
              <LogoLoop
                logos={[
                  { src: LogoViroBrand, alt: 'Viro', title: 'Viro' },
                  { src: CISA, alt: 'CISA', title: 'CISA' },
                  { src: ISEO, alt: 'ISEO', title: 'ISEO' },
                  { src: Cyberlock, alt: 'Cyber Lock', title: 'Cyber Lock' },
                ]}
                speed={80}
                direction="left"
                logoHeight={100}
                gap={80}
                hoverSpeed={20}
                scaleOnHover
                fadeOut
                fadeOutColor="#ffffff"
                ariaLabel="Trusted security brands"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-viro-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            <motion.div variants={itemVariants} className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-heading font-bold text-viro-dark-blue mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700">
                To provide superior security solutions that protect what matters most to our customers.
                We are committed to manufacturing high-quality, reliable, and innovative security products
                that exceed industry standards while maintaining competitive pricing and exceptional customer service.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-2xl font-heading font-bold text-viro-dark-blue mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700">
                To become the leading security hardware manufacturer in East Africa, recognized for innovation,
                quality, and customer satisfaction. We envision a future where every door is secured with
                VIRO LOCKS products, providing peace of mind to millions of customers.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why VIRO is Trusted */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-heading font-bold text-viro-dark-blue mb-4">
              Why VIRO is Trusted
            </h2>
            <p className="text-lg text-gray-600">
              What sets us apart in the security industry
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: '🏭',
                title: 'Manufacturing Excellence',
                description: 'State-of-the-art manufacturing facilities with strict quality control processes'
              },
              {
                icon: '🔬',
                title: 'Quality Assurance',
                description: 'Rigorous testing and quality checks at every stage of production'
              },
              {
                icon: '🌍',
                title: 'Wide Distribution',
                description: 'Extensive distribution network ensuring products reach customers efficiently'
              },
              {
                icon: '💼',
                title: 'Expert Team',
                description: 'Experienced professionals dedicated to security solutions'
              },
              {
                icon: '⚡',
                title: 'Innovation',
                description: 'Continuous research and development of new security technologies'
              },
              {
                icon: '🤝',
                title: 'Customer Service',
                description: 'Committed to providing exceptional support and after-sales service'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-heading font-semibold text-viro-dark-blue mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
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
              Our Achievements
            </h2>
            <p className="text-xl text-gray-200">
              Building trust through excellence and innovation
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
              { number: '50K+', label: 'Products Delivered', icon: '📦' },
              { number: '25+', label: 'Years of Excellence', icon: '🏆' },
              { number: '1000+', label: 'Satisfied Customers', icon: '😊' },
              { number: '500+', label: 'Product Lines', icon: '🔧' }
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

      {/* Quality Certifications */}
      <section className="py-20 bg-viro-dark-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-heading font-bold mb-4">
              Quality Certifications
            </h2>
            <p className="text-lg text-gray-200">
              Our commitment to quality is recognized through various certifications
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'ISO Standards',
                description: 'Compliance with international quality management standards'
              },
              {
                title: 'Security Ratings',
                description: 'Products tested and rated according to security industry standards'
              },
              {
                title: 'Quality Assurance',
                description: 'Regular audits and quality checks ensure consistent product quality'
              }
            ].map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-viro-royal-blue p-6 rounded-lg text-center"
              >
                <h3 className="text-xl font-heading font-semibold text-viro-gold mb-2">
                  {cert.title}
                </h3>
                <p className="text-gray-200">{cert.description}</p>
              </motion.div>
            ))}
          </motion.div>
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
            <h2 className="text-3xl font-heading font-bold text-viro-dark-blue mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-viro-dark-blue mb-8">
              Have questions? We'd love to hear from you
            </p>
            <Link
              to="/contact"
              className="inline-block bg-viro-dark-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-viro-royal-blue transition-colors"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;

