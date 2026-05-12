import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaSignOutAlt, FaTrash } from 'react-icons/fa';

const AdminDashboard = () => {
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem('adminToken');

  const fetchMessages = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin');
      }
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/projects`);
      setProjects(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/admin');
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMessages();
    fetchProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, navigate]);



  const deleteMessage = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/messages/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Message deleted');
      fetchMessages();
    } catch {
      toast.error('Failed to delete message');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-lightBg dark:bg-darkBg pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gradient">Admin Dashboard</h2>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
          >
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Messages Section */}
          <div className="glass p-6 rounded-2xl h-[600px] flex flex-col">
            <h3 className="text-2xl font-bold mb-6">Contact Messages</h3>
            <div className="overflow-y-auto pr-2 space-y-4 flex-grow">
              {messages.length === 0 ? (
                <p className="text-gray-500">No messages found.</p>
              ) : (
                messages.map(msg => (
                  <div key={msg._id} className="p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-white/10 relative group">
                    <button 
                      onClick={() => deleteMessage(msg._id)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <FaTrash />
                    </button>
                    <h4 className="font-bold text-lg">{msg.name}</h4>
                    <a href={`mailto:${msg.email}`} className="text-primary text-sm mb-2 block">{msg.email}</a>
                    <div className="text-sm font-semibold mb-2">Subject: {msg.subject}</div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm whitespace-pre-wrap">{msg.message}</p>
                    <div className="text-xs text-gray-400 mt-4">{new Date(msg.createdAt).toLocaleString()}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Projects Section (Read Only for now to show structure) */}
          <div className="glass p-6 rounded-2xl h-[600px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Manage Projects</h3>
              <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm">Add New</button>
            </div>
            <div className="overflow-y-auto pr-2 space-y-4 flex-grow">
              {projects.length === 0 ? (
                <p className="text-gray-500">No projects found in DB. Add some or mock data is used.</p>
              ) : (
                projects.map(proj => (
                  <div key={proj._id} className="p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-white/10 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{proj.title}</h4>
                      <p className="text-xs text-gray-500 truncate w-48">{proj.description}</p>
                    </div>
                    <div className="flex space-x-2 text-gray-400">
                      <button className="hover:text-primary"><i className="fa fa-edit"></i> Edit</button>
                      <button className="hover:text-red-500"><FaTrash /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
