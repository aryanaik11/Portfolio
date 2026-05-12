import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const certificates = [
  {
    title: 'Full Stack Generative & Agentic AI with Python',
    issuer: 'Udemy',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'
  },
  {
    title: 'Database Programming with SQL',
    issuer: 'Oracle',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg'
  },
  {
    title: 'Python for Beginners',
    issuer: 'Simplilearn',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-plain.svg'
  },
  {
    title: 'AI Powered Data Analytics Mastery',
    issuer: 'Independent',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg'
  },
  {
    title: 'SQL Gold Badge',
    issuer: 'HackerRank',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png'
  }
];

const Certifications = () => {

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Credentials</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">Certifications</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl flex items-start space-x-4 hover:shadow-[0_0_25px_rgba(14,165,233,0.2)] transition-shadow group"
            >
              <div className="w-16 h-16 shrink-0 bg-white/10 dark:bg-black/20 rounded-xl flex items-center justify-center p-3">
                <img src={cert.icon} alt={cert.issuer} className="w-full h-full object-contain filter group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200 leading-tight mb-2 group-hover:text-primary transition-colors">{cert.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center">
                  <FaCertificate className="mr-2 text-primary/70" /> {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
