import { motion } from 'framer-motion';
import { FaTrophy, FaGraduationCap, FaCode, FaUsers } from 'react-icons/fa';

const experiences = [
  {
    icon: <FaGraduationCap />,
    title: 'B.E. Computer Science Engineering',
    organization: 'PCCOER',
    date: '2023 - 2027',
    description: 'Currently pursuing Bachelor of Engineering with a 9.5 CGPA. Focused on AI, Machine Learning, and Data Analytics.',
  },
  {
    icon: <FaTrophy />,
    title: 'Hackathon Participant',
    organization: 'Smart India Hackathon & HackRx 6.0',
    date: '2023 - Present',
    description: 'Actively participated in national level hackathons, building innovative solutions and working under tight deadlines.',
  },
  {
    icon: <FaCode />,
    title: 'Competitive Programmer',
    organization: 'LeetCode & HackerRank',
    date: 'Continuous',
    description: 'Solved over 100+ algorithmic problems, continuously honing problem-solving and data structure skills.',
  },
  {
    icon: <FaUsers />,
    title: 'Student Club & Cultural Committee',
    organization: 'PCCOER',
    date: '2023 - Present',
    description: 'Active member involved in organizing events, demonstrating leadership, people management, and rapport building.',
  },
];

const Experience = () => {

  return (
    <section id="experience" className="py-20 relative bg-black/5 dark:bg-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">Experience & Achievements</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-primary/30 ml-4 md:ml-0 md:border-none space-y-12">
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 -translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="hidden md:block md:w-1/2"></div>
              
              <div className="absolute left-[-29px] md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full glass border-4 border-lightBg dark:border-darkBg flex items-center justify-center text-primary text-xl z-10 shadow-[0_0_15px_rgba(14,165,233,0.5)]">
                {exp.icon}
              </div>

              <div className={`md:w-1/2 w-full pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                <div className="glass p-6 rounded-2xl hover:scale-105 transition-transform duration-300 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="text-sm font-bold text-primary mb-2 tracking-wide">{exp.date}</div>
                  <h4 className="text-xl font-bold mb-1 text-gray-800 dark:text-gray-200">{exp.title}</h4>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium">{exp.organization}</div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
