import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { PlusCircle, FileText, DollarSign, Clock, Tag, Zap } from 'lucide-react';
import './CreateGig.css';

export default function CreateGig() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'design',
    price: '',
    duration: '',
    deliverables: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Get user from localStorage
  const getUserFromStorage = () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr || userStr === 'undefined' || userStr === 'null') {
        return {};
      }
      return JSON.parse(userStr);
    } catch (error) {
      console.error('Error parsing user:', error);
      return {};
    }
  };

  const user = getUserFromStorage();
  const token = localStorage.getItem('token');

  // Check if user is creator
  if (user.account_type !== 'creator') {
    return (
      <div className="create-gig-container">
        <div className="unauthorized-card">
          <h2>❌ Only Creators Can Post Gigs</h2>
          <p>Please switch to Creator account or create a new one.</p>
          <button onClick={() => navigate('/')} className="btn-back">Go Back</button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate inputs
      if (!formData.title || !formData.description || !formData.price || !formData.duration) {
        setError('Please fill all required fields');
        setLoading(false);
        return;
      }

      if (formData.description.length < 50) {
        setError('Description must be at least 50 characters');
        setLoading(false);
        return;
      }

      // Get user's current location
      let userLocation = { latitude: 17.385, longitude: 78.4867 }; // Default Hyderabad

      if (navigator.geolocation) {
        try {
          const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
          });
          userLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
        } catch (err) {
          console.log('Location access denied, using default location');
        }
      }

      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        creator: user._id,
        location: {
          type: 'Point',
          coordinates: [userLocation.longitude, userLocation.latitude],
          address: 'Hyderabad, India'
        }
      };

      console.log('Creating gig:', payload);

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const response = await axios.post(
        'http://localhost:5000/api/gigs/create',
        payload,
        config
      );

      console.log('Gig created:', response.data);

      setSuccess('✅ Gig posted successfully! Redirecting...');

      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Failed to create gig. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'design',
    'development',
    'marketing',
    'writing',
    'video',
    'music',
    'photography',
    'other'
  ];

  return (
    <div className="create-gig-container">
      <div className="create-gig-card">
        <div className="create-gig-header">
          <div className="create-gig-icon">
            <PlusCircle size={40} />
          </div>
          <h1>Post Your Gig</h1>
          <p>Share your skills and start earning</p>
        </div>

        {error && (
          <div className="error-alert">
            <span>❌ {error}</span>
          </div>
        )}

        {success && (
          <div className="success-alert">
            <span>✅ {success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="create-gig-form">
          {/* Title */}
          <div className="form-group-gig">
            <label>
              <FileText size={18} />
              <span>Gig Title *</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Professional Web Design Services"
              maxLength="80"
              required
            />
            <span className="char-count">{formData.title.length}/80</span>
          </div>

          {/* Description */}
          <div className="form-group-gig">
            <label>
              <FileText size={18} />
              <span>Description *</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what you offer in detail... (minimum 50 characters)"
              minLength="50"
              rows="6"
              required
            />
            <span className="char-count">{formData.description.length} characters {formData.description.length < 50 && '(min 50)'}</span>
          </div>

          {/* Category */}
          <div className="form-group-gig">
            <label>
              <Tag size={18} />
              <span>Category *</span>
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price & Duration - Side by Side */}
          <div className="form-row">
            <div className="form-group-gig">
              <label>
                <DollarSign size={18} />
                <span>Price (₹) *</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="5000"
                min="100"
                required
              />
            </div>

            <div className="form-group-gig">
              <label>
                <Clock size={18} />
                <span>Delivery Time (Days) *</span>
              </label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="7"
                min="1"
                max="365"
                required
              />
            </div>
          </div>

          {/* Deliverables */}
          <div className="form-group-gig">
            <label>
              <Zap size={18} />
              <span>What You'll Deliver (Optional)</span>
            </label>
            <textarea
              name="deliverables"
              value={formData.deliverables}
              onChange={handleChange}
              placeholder="e.g., 3 design concepts, source files, 2 revisions, etc."
              rows="3"
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-submit-gig" disabled={loading}>
            {loading ? (
              <>
                <div className="spinner-small"></div>
                <span>Posting Gig...</span>
              </>
            ) : (
              <>
                <PlusCircle size={20} />
                <span>Post Gig</span>
              </>
            )}
          </button>
        </form>

        <div className="gig-tips">
          <h4>💡 Tips for a great gig:</h4>
          <ul>
            <li>Use a clear, specific title that describes your service</li>
            <li>Write detailed description (at least 50 characters)</li>
            <li>Set competitive pricing based on market rates</li>
            <li>Be realistic about delivery time</li>
            <li>List all deliverables clearly to avoid confusion</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
