import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming & AI/ML',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'C++', level: 80 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'TensorFlow', level: 75 },
      { name: 'PyTorch', level: 70 },
      { name: 'Prompt Engineering', level: 90 },
    ],
  },
  {
    title: 'Frontend & Backend',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'JavaScript / HTML / CSS', level: 95 },
    ],
  },
  {
    title: 'Data Analytics & Databases',
    skills: [
      { name: 'Pandas & NumPy', level: 90 },
      { name: 'Power BI & Tableau', level: 85 },
      { name: 'SQL & PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'VectorDB', level: 75 },
    ],
  },
  {
    title: 'Cloud, DevOps & Soft Skills',
    skills: [
      { name: 'AWS Fundamentals', level: 70 },
      { name: 'Docker', level: 65 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Leadership & Comm.', level: 95 },
    ],
  },
];

const Skills = () => {

  return (
    <section id="skills" className="py-20 relative bg-black/5 dark:bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">My Skills</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="glass p-6 md:p-8 rounded-2xl"
            >
              <h4 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">{category.title}</h4>
              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                      <span className="text-sm text-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                        className="bg-gradient-to-r from-primary to-purple-500 h-2.5 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
