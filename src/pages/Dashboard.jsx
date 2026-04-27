import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  
  // For Admin: Create Project Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/projects');
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/projects', { title, description });
      setTitle('');
      setDescription('');
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2>Dashboard</h2>
        <div>
          <span style={{ fontWeight: 500, marginRight: '1rem' }}>Welcome, {user?.name}</span>
          <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--border)', borderRadius: '99px', fontSize: '0.875rem' }}>
            {user?.role}
          </span>
        </div>
      </div>

      {user?.role === 'ADMIN' && (
        <div className="card mb-8">
          <h3>Create New Assignment</h3>
          <form onSubmit={handleCreateProject} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Project Title</label>
              <input type="text" className="form-control" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows="3" value={description} onChange={e => setDescription(e.target.value)} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Create Assignment</button>
          </form>
        </div>
      )}

      <h3>Available Projects</h3>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {projects.length === 0 ? (
          <p className="text-muted">No projects found.</p>
        ) : (
          projects.map(project => (
            <div key={project.id} className="card flex flex-col justify-between">
              <div>
                <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{project.title}</h4>
                <p className="text-muted mb-4">{project.description}</p>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>By: {project.admin?.name}</span>
                <Link to={`/projects/${project.id}`} className="btn btn-secondary">View Project</Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
