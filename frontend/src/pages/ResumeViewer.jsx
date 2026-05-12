import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaDownload } from 'react-icons/fa';

const ResumeViewer = () => {
  // Placeholder URL. In production, this would be fetched from backend or local static assets.
  const resumeUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  return (
    <div className="min-h-screen bg-lightBg dark:bg-darkBg pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <Link to="/" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
            <FaArrowLeft className="mr-2" /> Back to Portfolio
          </Link>
          <a 
            href={resumeUrl}
            download="Arya_Naik_Resume.pdf"
            className="flex items-center bg-primary text-white px-6 py-2 rounded-lg hover:bg-sky-600 transition-colors shadow-lg"
          >
            <FaDownload className="mr-2" /> Download Resume
          </a>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl overflow-hidden shadow-2xl h-[80vh] border border-gray-200 dark:border-white/10"
        >
          {/* Using an iframe to render the PDF built-in browser viewer. For advanced needs, react-pdf can be used here. */}
          <iframe 
            src={`${resumeUrl}#toolbar=0`} 
            className="w-full h-full"
            title="Resume Preview"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
};

export default ResumeViewer;
