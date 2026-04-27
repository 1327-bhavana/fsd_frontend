import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Project = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [fileUrl, setFileUrl] = useState('');

  useEffect(() => {
    fetchProject();
    fetchSubmissions();
  }, [id]);

  const fetchProject = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/projects/${id}`);
      setProject(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/submissions/${id}`);
      setSubmissions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitWork = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/submissions', { projectId: id, fileUrl });
      setFileUrl('');
      fetchSubmissions();
    } catch (err) {
      console.error(err);
    }
  };

  if (!project) return <div>Loading...</div>;

  return (
    <div>
      <div className="card mb-8">
        <h2 style={{ color: 'var(--primary)' }}>{project.title}</h2>
        <p className="text-muted mt-2">{project.description}</p>
        <p className="mt-4" style={{ fontSize: '0.875rem' }}>Instructor: {project.admin?.name}</p>
      </div>

      {user.role === 'STUDENT' && (
        <div className="card mb-8" style={{ borderLeft: '4px solid var(--secondary)' }}>
          <h3>Submit Your Work</h3>
          <form onSubmit={handleSubmitWork} className="mt-4 flex gap-4">
            <input 
              type="url" 
              className="form-control" 
              placeholder="Enter your repository or file URL..." 
              value={fileUrl}
              onChange={e => setFileUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-secondary" style={{ whiteSpace: 'nowrap' }}>Submit Assignment</button>
          </form>
        </div>
      )}

      <h3>Peer Submissions</h3>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {submissions.length === 0 ? (
          <p className="text-muted">No submissions yet.</p>
        ) : (
          submissions.map(sub => (
            <div key={sub.id} className="card">
              <h4 className="mb-2">Student: {sub.student.name}</h4>
              <a href={sub.fileUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', marginBottom: '1rem', color: 'var(--primary)', wordBreak: 'break-all' }}>
                {sub.fileUrl}
              </a>
              <div className="flex justify-between items-center mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="text-muted" style={{ fontSize: '0.875rem' }}>{sub.reviews?.length || 0} Reviews</span>
                {sub.student.id !== user.id && (
                  <Link to={`/review/${sub.id}`} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem' }}>
                    Review this work
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Project;
