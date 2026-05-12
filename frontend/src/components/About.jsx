import { motion } from 'framer-motion';
const About = () => {
  const stats = [
    { label: 'GPA', value: '9.5', suffix: '' },
    { label: 'Problems Solved', value: '100', suffix: '+' },
    { label: 'Hackathons', value: '2', suffix: '+' },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Discover</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">About Me</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed"
          >
            <p>
              I am a <strong className="text-primary font-medium">B.E. Computer Science Engineering</strong> student at PCCOER (2023–2027) with a strong foundation in data analysis, machine learning, and Agentic AI.
            </p>
            <p>
              My passion lies in transforming raw data into actionable insights and building scalable, AI-driven solutions. I have hands-on experience in full-stack web development, SQL, dashboarding, visualization, and Generative AI.
            </p>
            <p>
              Beyond coding, I'm an active participant in hackathons like Smart India Hackathon and HackRx 6.0, where I thrive on solving complex problems collaboratively.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => (
              <div key={index} className="glass p-6 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="text-4xl font-bold text-gradient mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
