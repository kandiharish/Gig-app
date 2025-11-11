import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, Clock, MapPin, User, Package, ArrowLeft, MessageCircle, Bookmark } from 'lucide-react';
import './GigDetail.css';

export default function GigDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [gig, setGig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingRequirements, setBookingRequirements] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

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
    fetchGigDetails();
  }, [id]);

  const fetchGigDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/gigs/${id}`);
      setGig(response.data);
    } catch (err) {
      setError('Failed to load gig details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!user._id) {
      alert('Please login to book this gig');
      navigate('/login');
      return;
    }

    if (!bookingRequirements.trim()) {
      alert('Please provide your requirements');
      return;
    }

    setBookingLoading(true);

    try {
      // Step 1: Create Razorpay order
      const orderResponse = await axios.post(
        'http://localhost:5000/api/payment/create-order',
        { amount: gig.price, gigId: gig._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Step 2: Open Razorpay payment
      const options = {
        key: 'rzp_test_demo',
        amount: orderResponse.data.amount,
        currency: 'INR',
        name: 'GigHub',
        description: gig.title,
        order_id: orderResponse.data.id,
        handler: async function (response) {
          try {
            await axios.post(
              'http://localhost:5000/api/payment/verify-payment',
              response,
              { headers: { Authorization: `Bearer ${token}` } }
            );

            await axios.post(
              'http://localhost:5000/api/bookings/create',
              { gigId: gig._id, requirements: bookingRequirements },
              { headers: { Authorization: `Bearer ${token}` } }
            );

            alert('✅ Payment successful! Booking created!');
            setShowBookingModal(false);
            setBookingRequirements('');
          } catch (error) {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone || '9999999999'
        },
        theme: {
          color: '#667eea'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Failed to initiate payment');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="gig-detail-container">
        <div className="loading-detail">
          <div className="spinner-modern"></div>
          <p>Loading gig details...</p>
        </div>
      </div>
    );
  }

  if (error || !gig) {
    return (
      <div className="gig-detail-container">
        <div className="error-detail">
          <h2>❌ {error || 'Gig not found'}</h2>
          <button onClick={() => navigate('/')} className="btn-back-home">
            <ArrowLeft size={20} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="gig-detail-container">
      <div className="gig-detail-content">
        {/* Back Button */}
        <button onClick={() => navigate('/')} className="btn-back-detail">
          <ArrowLeft size={20} />
          <span>Back to Gigs</span>
        </button>

        <div className="detail-grid">
          {/* Left Column - Main Info */}
          <div className="detail-left">
            {/* Gig Image */}
            <div className="gig-detail-image">
              <div className="category-badge-detail">{gig.category}</div>
            </div>

            {/* Gig Title & Description */}
            <div className="gig-detail-header">
              <h1>{gig.title}</h1>
              <div className="gig-meta-detail">
                <div className="meta-item">
                  <Star size={18} fill="#fbbf24" stroke="#fbbf24" />
                  <span>4.9 (127 reviews)</span>
                </div>
                <div className="meta-item">
                  <Clock size={18} />
                  <span>{gig.duration} days delivery</span>
                </div>
                <div className="meta-item">
                  <MapPin size={18} />
                  <span>Hyderabad</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="gig-description-section">
              <h2>About This Gig</h2>
              <p>{gig.description}</p>
            </div>

            {/* Deliverables */}
            {gig.deliverables && (
              <div className="gig-deliverables-section">
                <h2>What You'll Get</h2>
                <div className="deliverables-list">
                  <Package size={20} />
                  <p>{gig.deliverables}</p>
                </div>
              </div>
            )}

            {/* Creator Info */}
            <div className="creator-section">
              <h2>About The Creator</h2>
              <div className="creator-card-detail">
                <div className="creator-avatar-detail">
                  {gig.creator?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="creator-info-detail">
                  <h3>{gig.creator?.name || 'User'}</h3>
                  <p>{gig.creator?.account_type || 'Creator'}</p>
                  <div className="creator-stats">
                    <span>⭐ 4.9 rating</span>
                    <span>• 127 reviews</span>
                    <span>• 89 orders</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="detail-right">
            <div className="booking-card-sticky">
              <div className="booking-card-header">
                <div className="price-section-detail">
                  <span className="price-label">Starting at</span>
                  <div className="price-amount-detail">₹{gig.price}</div>
                </div>
              </div>

              <div className="booking-features">
                <div className="feature-item">
                  <Clock size={18} />
                  <span>{gig.duration} Days Delivery</span>
                </div>
                <div className="feature-item">
                  <Package size={18} />
                  <span>All Deliverables Included</span>
                </div>
              </div>

              <button 
                onClick={() => setShowBookingModal(true)}
                className="btn-book-now"
                disabled={!user._id || user._id === gig.creator?._id}
              >
                {user._id === gig.creator?._id ? 'Your Own Gig' : '📦 Book Now'}
              </button>

              <button className="btn-contact">
                <MessageCircle size={20} />
                Contact Creator
              </button>

              <button className="btn-save">
                <Bookmark size={20} />
                Save for Later
              </button>

              <div className="booking-guarantee">
                <h4>✅ Our Guarantee</h4>
                <ul>
                  <li>Money-back guarantee</li>
                  <li>Secure payment</li>
                  <li>24/7 support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Book This Gig</h3>
            <p>Provide your requirements:</p>
            <textarea
              value={bookingRequirements}
              onChange={(e) => setBookingRequirements(e.target.value)}
              placeholder="Describe what you need in detail..."
              rows="5"
              style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '8px', 
                border: '2px solid #e5e5e5',
                fontSize: '14px',
                marginTop: '10px'
              }}
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
              <button 
                onClick={handleBooking}
                disabled={bookingLoading || !bookingRequirements.trim()}
                style={{ 
                  flex: 1, 
                  padding: '12px', 
                  background: bookingLoading || !bookingRequirements.trim() 
                    ? '#ccc' 
                    : 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: bookingLoading || !bookingRequirements.trim() ? 'not-allowed' : 'pointer',
                  fontWeight: '600'
                }}
              >
                {bookingLoading ? 'Booking...' : 'Confirm Booking'}
              </button>
              <button 
                onClick={() => setShowBookingModal(false)}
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
