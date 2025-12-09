import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LogoViroBrand from '../LogoViroBrand.jpg';

const Footer = () => {
  return (
    <footer className="bg-viro-dark-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={LogoViroBrand}
                alt="Viro Locks logo"
                className="h-10 w-auto rounded-sm shadow-sm bg-white/90 p-1"
                loading="lazy"
              />
              <h3 className="text-xl font-heading font-bold text-viro-gold">
                VIRO LOCKS LTD
              </h3>
            </div>
            <p className="text-viro-light-grey mb-4">
              Trusted Security Solutions for Every Door
            </p>
            <p className="text-sm text-viro-light-grey">
              Leading manufacturer of premium security hardware and locks for residential, commercial, and industrial applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-viro-light-grey hover:text-viro-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-viro-light-grey hover:text-viro-gold transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-viro-light-grey hover:text-viro-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-viro-light-grey hover:text-viro-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-viro-light-grey">
              <p>
                <strong className="text-white">Address:</strong><br />
                P.O BOX 48876 00100<br />
                Nairobi, Kenya
              </p>
              <p>
                <strong className="text-white">Phone:</strong><br />
                020 2032120/1<br />
                0733 618 574<br />
                0770 242 970/1<br />
                0722 205 387
              </p>
              <p>
                <strong className="text-white">Email:</strong><br />
                <a href="mailto:info@viro.bobmilgroup.com" className="hover:text-viro-gold transition-colors">
                  info@viro.bobmilgroup.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-viro-royal-blue mt-8 pt-8 text-center text-sm text-viro-light-grey">
          <p>&copy; {new Date().getFullYear()} VIRO LOCKS LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

