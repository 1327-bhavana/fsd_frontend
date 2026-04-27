import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="text-center" style={{ padding: '4rem 0' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>
        Elevate Learning Through Peer Review
      </h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
        Our platform empowers students to collaborate, review each other's work, and provide constructive feedback. 
        Improve outcomes by learning from your peers.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/register" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
          Get Started
        </Link>
        <Link to="/about" className="btn btn-secondary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
          Learn More
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-8 mt-8" style={{ marginTop: '5rem', textAlign: 'left' }}>
        <div className="card">
          <h3 style={{ color: 'var(--primary)' }}>Submit Work</h3>
          <p className="text-muted">Easily upload your projects and assignments for peer evaluation.</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--secondary)' }}>Review Peers</h3>
          <p className="text-muted">Provide ratings and constructive feedback on other students' submissions.</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--danger)' }}>Track Progress</h3>
          <p className="text-muted">Monitor your feedback, see your ratings, and improve iteratively.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
