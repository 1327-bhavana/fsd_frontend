import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Review = () => {
  const { submissionId } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [reviews, setReviews] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReviews();
  }, [submissionId]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reviews/${submissionId}`);
      setReviews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/reviews', { submissionId, feedback, rating });
      setFeedback('');
      setRating(5);
      fetchReviews();
    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting review');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="mb-4">Submission Reviews</h2>
      
      <div className="card mb-8">
        <h3>Submit Your Feedback</h3>
        {error && <div style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>{error}</div>}
        <form onSubmit={handleSubmitReview} className="mt-4">
          <div className="form-group">
            <label className="form-label">Feedback</label>
            <textarea 
              className="form-control" 
              rows="4" 
              placeholder="Provide constructive feedback..."
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Rating (1-5)</label>
            <select 
              className="form-control" 
              value={rating} 
              onChange={e => setRating(Number(e.target.value))}
              style={{ width: '100px' }}
            >
              {[1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary mt-2">Submit Review</button>
        </form>
      </div>

      <h3 className="mb-4">Previous Feedback</h3>
      {reviews.length === 0 ? (
        <p className="text-muted">No reviews have been submitted yet. Be the first!</p>
      ) : (
        <div className="flex flex-col gap-4">
          {reviews.map(review => (
            <div key={review.id} className="card">
              <div className="flex justify-between items-center mb-2">
                <span style={{ fontWeight: 500 }}>{review.reviewer.name}</span>
                <span style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.875rem' }}>
                  Rating: {review.rating}/5
                </span>
              </div>
              <p className="text-muted" style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap' }}>{review.feedback}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Review;
