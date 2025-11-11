import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Briefcase, PlusCircle, User, LogOut, Menu, X, Moon, Sun, UserCircle, Bell, MessageSquare } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const getUserFromStorage = () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr || userStr === 'undefined' || userStr === 'null') {
        return {};
      }
      return JSON.parse(userStr);
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return {};
    }
  };

  const [user, setUser] = useState(getUserFromStorage());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleStorageChange = () => {
      setUser(getUserFromStorage());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Fetch notifications
  useEffect(() => {
    if (user._id) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user._id]);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(response.data);
      setUnreadCount(response.data.filter(n => !n.read).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser({});
    window.location.href = '/';
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`modern-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-wrapper">
        {/* Logo */}
        <Link to="/" className="modern-logo">
          <div className="logo-gradient">
            <Briefcase size={22} strokeWidth={2.5} />
          </div>
          <span className="logo-name">GigHub</span>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-center">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <Home size={18} />
            <span>Explore</span>
          </Link>

          <Link to="/chat" className={`nav-link ${isActive('/chat') ? 'active' : ''}`}>
            <MessageSquare size={18} />
            <span>Chat</span>
          </Link>

          {user.account_type === 'creator' && (
            <>
              <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                <Briefcase size={18} />
                <span>Dashboard</span>
              </Link>
              <Link to="/create-gig" className={`nav-link ${isActive('/create-gig') ? 'active' : ''}`}>
                <PlusCircle size={18} />
                <span>Post Gig</span>
              </Link>
            </>
          )}
        </div>

        {/* Right Section */}
        <div className="nav-right">
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notification Bell */}
          {user._id && (
            <div className="notification-bell" style={{ position: 'relative' }}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '8px'
                }}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    background: '#ff4444',
                    color: 'white',
                    borderRadius: '50%',
                    width: '18px',
                    height: '18px',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div style={{
                  position: 'absolute',
                  top: '45px',
                  right: '0',
                  width: '320px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                  zIndex: 1000,
                  maxHeight: '400px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    padding: '16px',
                    borderBottom: '1px solid #e5e5e5',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>Notifications</h3>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        fontSize: '20px',
                        cursor: 'pointer'
                      }}
                    >✕</button>
                  </div>
                  <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                    {notifications.length === 0 ? (
                      <p style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                        No notifications yet
                      </p>
                    ) : (
                      notifications.map(notif => (
                        <div 
                          key={notif._id} 
                          onClick={() => markAsRead(notif._id)}
                          style={{
                            padding: '16px',
                            borderBottom: '1px solid #f0f0f0',
                            cursor: 'pointer',
                            background: notif.read ? 'white' : '#f8f9ff',
                            transition: 'background 0.2s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                          onMouseLeave={(e) => e.currentTarget.style.background = notif.read ? 'white' : '#f8f9ff'}
                        >
                          <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600' }}>
                            {notif.title}
                          </h4>
                          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#666' }}>
                            {notif.message}
                          </p>
                          <span style={{ fontSize: '11px', color: '#999' }}>
                            {new Date(notif.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {!user.name ? (
            <>
              <Link to="/login" className="nav-link-text">Login</Link>
              <Link to="/signup" className="btn-gradient">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <div className="user-menu" onClick={() => setShowDropdown(!showDropdown)}>
                <div className="user-avatar-gradient">
                  <span>{user.name?.charAt(0).toUpperCase()}</span>
                </div>
                {showDropdown && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-header">
                      <strong>{user.name}</strong>
                      <span>{user.account_type}</span>
                    </div>
                    <button onClick={() => { navigate('/profile'); setShowDropdown(false); }} className="dropdown-item">
                      <UserCircle size={16} />
                      Profile
                    </button>
                    {user.account_type === 'creator' && (
                      <button onClick={() => { navigate('/dashboard'); setShowDropdown(false); }} className="dropdown-item">
                        <Briefcase size={16} />
                        Dashboard
                      </button>
                    )}
                    <button onClick={handleLogout} className="dropdown-item logout-item">
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-nav">
          <Link to="/" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            <Home size={20} />
            <span>Explore</span>
          </Link>

          <Link to="/chat" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            <MessageSquare size={20} />
            <span>Chat</span>
          </Link>
          
          {user.account_type === 'creator' && (
            <>
              <Link to="/dashboard" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                <Briefcase size={20} />
                <span>Dashboard</span>
              </Link>
              <Link to="/create-gig" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                <PlusCircle size={20} />
                <span>Post Gig</span>
              </Link>
            </>
          )}

          {!user.name ? (
            <>
              <Link to="/login" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                <User size={20} />
                <span>Login</span>
              </Link>
              <Link to="/signup" className="mobile-link primary" onClick={() => setMobileMenuOpen(false)}>
                <User size={20} />
                <span>Sign Up</span>
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
                <UserCircle size={20} />
                <span>Profile</span>
              </Link>
              <button onClick={handleLogout} className="mobile-link logout">
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
