import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Phone, MapPin, Briefcase, Edit2, Save, X } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    bio: ''
  });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };
      
      const response = await axios.get('http://localhost:5000/api/auth/profile', config);
      setUser(response.data);
      setFormData({
        name: response.data.name,
        phone: response.data.phone || '',
        bio: response.data.bio || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.put('http://localhost:5000/api/auth/profile', formData, config);
      
      alert('✅ Profile updated successfully!');
      setEditing(false);
      fetchProfile();
    } catch (error) {
      alert('Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-profile">
          <div className="spinner-modern"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-content">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-large">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-header-info">
            {editing ? (
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="edit-input-name"
              />
            ) : (
              <h1>{user?.name}</h1>
            )}
            <div className="profile-badge">
              {user?.account_type === 'creator' ? '🎨 Creator' : '💼 Client'}
            </div>
          </div>
          <div className="profile-actions">
            {editing ? (
              <>
                <button onClick={handleSave} className="btn-save">
                  <Save size={18} />
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="btn-cancel">
                  <X size={18} />
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={() => setEditing(true)} className="btn-edit-profile">
                <Edit2 size={18} />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <h2>Profile Information</h2>
          
          <div className="detail-row">
            <div className="detail-icon">
              <Mail size={20} />
            </div>
            <div className="detail-content">
              <label>Email</label>
              <p>{user?.email}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-icon">
              <Phone size={20} />
            </div>
            <div className="detail-content">
              <label>Phone</label>
              {editing ? (
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="edit-input"
                  placeholder="Enter phone number"
                />
              ) : (
                <p>{user?.phone || 'Not provided'}</p>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-icon">
              <Briefcase size={20} />
            </div>
            <div className="detail-content">
              <label>Account Type</label>
              <p>{user?.account_type === 'creator' ? 'Creator' : 'Client'}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-icon">
              <MapPin size={20} />
            </div>
            <div className="detail-content">
              <label>Location</label>
              <p>{user?.location?.address || 'Hyderabad, India'}</p>
            </div>
          </div>

          {user?.account_type === 'creator' && (
            <div className="detail-row">
              <div className="detail-icon">
                <User size={20} />
              </div>
              <div className="detail-content">
                <label>Bio</label>
                {editing ? (
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    className="edit-textarea"
                    placeholder="Tell us about yourself..."
                    rows="4"
                  />
                ) : (
                  <p>{user?.bio || 'No bio added yet'}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
