import React from 'react';

const About = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 0' }}>
      <h1 className="mb-4" style={{ color: 'var(--primary)', textAlign: 'center' }}>About Peer Review Platform</h1>
      
      <div className="card mb-8">
        <h2 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>The Problem</h2>
        <p className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
          Traditional education often relies on a one-to-many feedback model where instructors are the sole evaluators. 
          This limits the amount of feedback a student can receive and misses out on the immense learning potential of evaluating others' work.
        </p>
      </div>

      <div className="card mb-8">
        <h2 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>Our Solution</h2>
        <p className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
          We provide a seamless platform for students to upload their project submissions and actively review the work of their peers. 
          Teachers can easily manage projects, while students engage in a collaborative loop of constructive criticism and knowledge sharing.
        </p>
      </div>

      <div className="card">
        <h2 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>Key Features & Benefits</h2>
        <ul className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.6', paddingLeft: '1.5rem' }}>
          <li className="mb-2"><strong>Collaborative Learning:</strong> Improve your own understanding by analyzing how peers approach similar problems.</li>
          <li className="mb-2"><strong>Constructive Feedback:</strong> Receive diverse perspectives on your submissions to refine your work.</li>
          <li className="mb-2"><strong>Role Management:</strong> Distinct dashboards for Teachers to manage assignments and Students to submit/review.</li>
          <li className="mb-2"><strong>Modern Interface:</strong> A clean, user-friendly experience designed to eliminate friction in the review process.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
