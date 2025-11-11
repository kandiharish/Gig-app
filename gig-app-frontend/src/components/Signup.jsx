import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, Mail, Lock, User, Phone, Briefcase } from 'lucide-react';
import './Auth.css';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    account_type: 'buyer'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      console.log('Submitting:', formData); // Debug log
      
      const response = await axios.post('http://localhost:5000/api/auth/signup', formData);
      
      console.log('Response:', response.data); // Debug log
      
      // Save token and user info
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify({
        _id: response.data._id,
        name: response.data.name,
        email: response.data.email,
        phone: response.data.phone,
        account_type: response.data.account_type
      }));

      setSuccess('Account created successfully! Redirecting...');
      
      // Redirect after 1.5 seconds
      setTimeout(() => {
        navigate('/');
        window.location.reload();
      }, 1500);
      
    } catch (err) {
      console.error('Signup error:', err); // Debug log
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">
            <UserPlus size={32} />
          </div>
          <h1>Create Account</h1>
          <p>Join thousands of freelancers and buyers</p>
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

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>
              <User size={18} />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Mail size={18} />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Phone size={18} />
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 9876543210"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={18} />
              <span>Password</span>
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label>
              <Briefcase size={18} />
              <span>Account Type</span>
            </label>
            <div className="account-type-options">
              <button
                type="button"
                className={`account-type-btn ${formData.account_type === 'buyer' ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, account_type: 'buyer' })}
              >
                <div className="account-type-icon buyer-icon">👤</div>
                <div className="account-type-content">
                  <strong>Buyer</strong>
                  <span>I want to hire freelancers</span>
                </div>
              </button>

              <button
                type="button"
                className={`account-type-btn ${formData.account_type === 'creator' ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, account_type: 'creator' })}
              >
                <div className="account-type-icon creator-icon">💼</div>
                <div className="account-type-content">
                  <strong>Creator</strong>
                  <span>I want to offer services</span>
                </div>
              </button>
            </div>
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? (
              <>
                <div className="spinner-small"></div>
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <UserPlus size={20} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
      </div>
    </div>
  );
}
