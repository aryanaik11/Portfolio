import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode, FaDownload } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ['Full Stack Developer', 'AI/ML Enthusiast', 'Data Analyst'];

  function tick() {
    let i = loopNum % words.length;
    let fullText = words[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prevSpeed => prevSpeed / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(1000); // Pause at end of word
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150);
    }
  }

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => { clearInterval(ticker); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, isDeleting]);

;

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/aryanaikcomp23-beep', delay: 0.1 },
    { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/arya-naik-551672292/', delay: 0.2 },
    { icon: <FaCode />, url: 'https://leetcode.com/u/aryanaik/', delay: 0.3 },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glowing blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-blob -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between w-full">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 text-center md:text-left z-10"
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-medium tracking-wide mb-2"
          >
            Welcome to my portfolio
          </motion.p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Hi, I'm <br/>
            <span className="text-gradient">Arya Naik</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-6 h-[40px]">
            {text}<span className="animate-pulse">|</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
            I craft scalable web applications and explore the frontiers of AI/ML to solve complex problems with elegant code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
            <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-sky-600 transition-all shadow-[0_0_20px_rgba(14,165,233,0.4)] w-full sm:w-auto">
              View Projects
            </button>
            <Link to="/resume" className="px-8 py-3 rounded-full border border-gray-300 dark:border-gray-700 hover:border-primary dark:hover:border-primary font-medium transition-all w-full sm:w-auto flex items-center justify-center space-x-2">
              <FaDownload /> <span>Resume</span>
            </Link>
          </div>

          <div className="flex items-center justify-center md:justify-start space-x-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + link.delay }}
                className="text-gray-500 hover:text-primary dark:hover:text-primary transition-colors text-2xl"
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Content - Abstract Tech Graphic or Image placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center"
        >
          <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] relative">
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 border-dashed animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border-2 border-purple-500/30 animate-[spin_15s_linear_infinite_reverse]"></div>
            
            {/* Inner Content - Could be replaced with actual avatar later */}
            <div className="absolute inset-8 rounded-full glass flex items-center justify-center overflow-hidden">
                <div className="text-6xl font-bold text-gray-800 dark:text-gray-200 opacity-20 select-none tracking-tighter">
                  {"</>"}
                </div>
            </div>

            {/* Floating tech nodes */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute top-10 right-10 w-16 h-16 glass rounded-2xl flex items-center justify-center text-2xl text-[#61DAFB]"
            >
              <i className="devicon-react-original"></i>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-10 left-10 w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl text-[#3776AB]"
            >
              <i className="devicon-python-plain"></i>
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
