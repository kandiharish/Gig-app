import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Briefcase, Edit, Trash2, Plus, TrendingUp, DollarSign, Clock, Eye } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const [myGigs, setMyGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalGigs: 0,
    totalEarnings: 0,
    activeOrders: 0
  });
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  const navigate = useNavigate();

  const getUserFromStorage = () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr || userStr === 'undefined' || userStr === 'null') {
        return {};
      }
      return JSON.parse(userStr);
    } catch (error) {
      return {};
    }
  };

  const user = getUserFromStorage();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!user._id || !token) {
      navigate('/login');
      return;
    }
    if (user.account_type !== 'creator') {
      alert('Dashboard is only for creators');
      navigate('/');
      return;
    }
    fetchMyGigs();
  }, []);

  const fetchMyGigs = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      
      const response = await axios.get('http://localhost:5000/api/gigs/creator/my-gigs', config);
      setMyGigs(response.data);
      
      // Calculate stats
      setStats({
        totalGigs: response.data.length,
        totalEarnings: response.data.reduce((sum, gig) => sum + gig.price, 0),
        activeOrders: response.data.length * 3 // Mock data
      });
    } catch (error) {
      console.error('Error fetching gigs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (gigId) => {
    if (!window.confirm('Are you sure you want to delete this gig?')) {
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      await axios.delete(`http://localhost:5000/api/gigs/${gigId}`, config);
      alert('Gig deleted successfully!');
      fetchMyGigs(); // Refresh list
    } catch (error) {
      console.error('Error deleting gig:', error);
      alert('Failed to delete gig');
    }
  };

  const handleSubmitReview = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.post(
        'http://localhost:5000/api/reviews/create',
        {
          gigId: selectedBooking.gig._id,
          rating: reviewData.rating,
          comment: reviewData.comment
        },
        config
      );

      alert('✅ Review submitted successfully!');
      setShowReviewModal(false);
      setReviewData({ rating: 5, comment: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-dashboard">
          <div className="spinner-modern"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1>My Dashboard</h1>
            <p>Welcome back, {user.name}! 👋</p>
          </div>
          <button onClick={() => navigate('/create-gig')} className="btn-add-gig">
            <Plus size={20} />
            Post New Gig
          </button>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-purple">
            <div className="stat-icon">
              <Briefcase size={28} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Gigs</p>
              <h3 className="stat-value">{stats.totalGigs}</h3>
            </div>
          </div>

          <div className="stat-card stat-green">
            <div className="stat-icon">
              <DollarSign size={28} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Value</p>
              <h3 className="stat-value">₹{stats.totalEarnings.toLocaleString()}</h3>
            </div>
          </div>

          <div className="stat-card stat-orange">
            <div className="stat-icon">
              <TrendingUp size={28} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Active Orders</p>
              <h3 className="stat-value">{stats.activeOrders}</h3>
            </div>
          </div>
        </div>

        {/* Gigs List */}
        <div className="gigs-section">
          <h2>My Gigs ({myGigs.length})</h2>
          
          {myGigs.length === 0 ? (
            <div className="empty-gigs">
              <Briefcase size={64} />
              <h3>No gigs yet</h3>
              <p>Create your first gig to start earning!</p>
              <button onClick={() => navigate('/create-gig')} className="btn-create-first">
                <Plus size={20} />
                Create Your First Gig
              </button>
            </div>
          ) : (
            <div className="gigs-table">
              {myGigs.map((gig) => (
                <div key={gig._id} className="gig-row">
                  <div className="gig-row-left">
                    <div className="gig-row-image">
                      {gig.category.charAt(0).toUpperCase()}
                    </div>
                    <div className="gig-row-info">
                      <h4>{gig.title}</h4>
                      <div className="gig-row-meta">
                        <span className="category-tag">{gig.category}</span>
                        <span className="meta-text">
                          <Clock size={14} />
                          {gig.duration} days
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="gig-row-right">
                    <div className="gig-price-dash">₹{gig.price}</div>
                    <div className="gig-actions">
                      <button 
                        onClick={() => navigate(`/gig/${gig._id}`)}
                        className="btn-action btn-view"
                        title="View"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        onClick={() => alert('Edit feature coming soon!')}
                        className="btn-action btn-edit"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(gig._id)}
                        className="btn-action btn-delete"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="modal-overlay" onClick={() => setShowReviewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Leave a Review</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Rating
              </label>
              <select
                value={reviewData.rating}
                onChange={(e) => setReviewData({ ...reviewData, rating: parseInt(e.target.value) })}
                style={{ 
                  width: '100%', 
                  padding: '10px', 
                  borderRadius: '8px', 
                  border: '2px solid #e5e5e5',
                  fontSize: '14px'
                }}
              >
                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                <option value={4}>⭐⭐⭐⭐ Good</option>
                <option value={3}>⭐⭐⭐ Average</option>
                <option value={2}>⭐⭐ Poor</option>
                <option value={1}>⭐ Bad</option>
              </select>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Your Review
              </label>
              <textarea
                value={reviewData.comment}
                onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                placeholder="Share your experience..."
                rows="4"
                style={{ 
                  width: '100%', 
                  padding: '10px', 
                  borderRadius: '8px', 
                  border: '2px solid #e5e5e5',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={handleSubmitReview}
                disabled={!reviewData.comment.trim()}
                style={{ 
                  flex: 1, 
                  padding: '12px', 
                  background: !reviewData.comment.trim() ? '#ccc' : 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: !reviewData.comment.trim() ? 'not-allowed' : 'pointer',
                  fontWeight: '600'
                }}
              >
                Submit Review
              </button>
              <button 
                onClick={() => setShowReviewModal(false)}
                style={{ 
                  padding: '12px 24px', 
                  background: '#e5e5e5',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
