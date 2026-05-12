import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import axios from 'axios';

const mockProjects = [
  {
    _id: '1',
    title: 'EduRAG AI – RAG-Based AI Teaching Assistant',
    description: 'An intelligent AI assistant for context-aware academic responses using Retrieval-Augmented Generation.',
    techStack: ['React', 'Python', 'Hugging Face', 'FAISS', 'Mistral 7B', 'VectorDB'],
    githubLink: '#',
    liveLink: '#',
    features: ['Retrieval-Augmented Generation', 'Semantic search', 'Embeddings', 'Prompt engineering'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: '2',
    title: 'CivicAI – Smart Civic Issue Platform',
    description: 'Platform for reporting civic issues with AI image classification and geo-clustering.',
    techStack: ['HTML', 'CSS', 'Node.js', 'MongoDB', 'TensorFlow.js'],
    githubLink: '#',
    liveLink: '#',
    features: ['Issue reporting', 'AI image classification', 'Geo clustering', 'Hotspot prediction'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800'
  },
  {
    _id: '3',
    title: 'Consumer Shopping Behavior Analysis',
    description: 'Data analytics project to derive actionable insights from customer shopping data.',
    techStack: ['Python', 'SQL', 'Power BI', 'Pandas'],
    githubLink: '#',
    liveLink: '#',
    features: ['EDA', 'Customer segmentation', 'Trend analysis', 'Dashboard visualization'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  }
];

const Projects = () => {
  const [projects, setProjects] = useState(mockProjects);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    // Optionally fetch from backend if available
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/projects`);
        if (res.data && res.data.length > 0) {
          setProjects(res.data);
        }
      } catch {
        console.log('Using mock projects');
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all z-10"></div>
                <img src={project.image || 'https://via.placeholder.com/800x400'} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-xl font-bold mb-3 line-clamp-2">{project.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="text-primary hover:text-purple-500 font-medium text-sm transition-colors"
                  >
                    View Details &rarr;
                  </button>
                  <div className="flex space-x-3 text-gray-500">
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaGithub size={20} /></a>
                    )}
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaExternalLinkAlt size={18} /></a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-darkCard w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              <div className="relative h-64 md:h-80 shrink-0">
                <img src={selectedProject.image || 'https://via.placeholder.com/800x400'} alt={selectedProject.title} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors"
                >
                  &times;
                </button>
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gradient">{selectedProject.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{selectedProject.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3">Key Features</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300">
                    {selectedProject.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  {selectedProject.githubLink && (
                    <a href={selectedProject.githubLink} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors">
                      <FaGithub /> <span>Source Code</span>
                    </a>
                  )}
                  {selectedProject.liveLink && (
                    <a href={selectedProject.liveLink} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg bg-primary text-white hover:bg-sky-600 transition-colors">
                      <FaExternalLinkAlt /> <span>Live Preview</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
