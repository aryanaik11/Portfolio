import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-200 dark:border-white/10 text-center relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-gray-600 dark:text-gray-400 flex items-center justify-center space-x-2">
          <span>Built with</span>
          <FaHeart className="text-red-500 animate-pulse" />
          <span>by</span>
          <span className="font-bold text-primary">Arya Naik</span>
        </p>
        <p className="text-sm text-gray-500 mt-2">
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
