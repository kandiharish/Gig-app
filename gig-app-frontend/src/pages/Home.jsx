import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapPin, Search, Star, TrendingUp, Users, Briefcase, Clock, Award, ChevronRight } from 'lucide-react';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';
import './Home.css';


// Fix Leaflet icon issue
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function Home() {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();


  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const categories = [
    { name: 'All', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
    { name: 'Design', gradient: 'linear-gradient(135deg, #f093fb, #f5576c)' },
    { name: 'Development', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    { name: 'Marketing', gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
    { name: 'Writing', gradient: 'linear-gradient(135deg, #fa709a, #fee140)' },
    { name: 'Video', gradient: 'linear-gradient(135deg, #30cfd0, #330867)' },
  ];

  const stats = [
    { icon: <Users size={24} />, value: '15K+', label: 'Freelancers', color: 'var(--orange)' },
    { icon: <Briefcase size={24} />, value: '8K+', label: 'Active Gigs', color: 'var(--green)' },
    { icon: <Award size={24} />, value: '99%', label: 'Success Rate', color: 'var(--pink)' },
  ];

  const topCreators = [
    { name: 'Alex Johnson', role: 'UI/UX Designer', rating: 4.9, jobs: 127 },
    { name: 'Sarah Miller', role: 'Full Stack Dev', rating: 5.0, jobs: 93 },
    { name: 'Mike Chen', role: 'Video Editor', rating: 4.8, jobs: 156 },
  ];

  useEffect(() => {
    fetchGigs();
  }, []);

  const fetchGigs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/gigs/all');
      setGigs(response.data);
    } catch (error) {
      console.log('Error:', error);
    } finally {
      setLoading(false);
    }
  };
const filteredGigs = gigs
  .filter(gig => {
    const matchesSearch = gig.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                            gig.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  })
  .sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
    return 0;
  });

 

  return (
    <div className="modern-home">
      {/* Hero Section */}
      <section className="hero-modern">
        <div className="hero-grid">
          <div className="hero-left">
           <div className="badge-new">
  <span>🚀</span>
  <span>New: Smart Gig Matching</span>
</div>

            
            <h1 className="hero-heading">
              Find <span className="gradient-text">Local Talent</span><br />
              Anywhere You Need
            </h1>
            
            <p className="hero-desc">
              Connect with skilled professionals near you. Post gigs, hire talent, 
              and get work done efficiently. Join 15K+ freelancers today.
            </p>

            {/* Modern Search */}
            <div className="search-modern">
              <div className="search-input-wrapper">
                <Search className="search-icon-modern" size={20} />
                <input
                  type="text"
                  placeholder="What service are you looking for?"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input-modern"
                />
              </div>
              <button className="search-btn-modern">
                <span>Search</span>
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Stats Row */}
            <div className="stats-row">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-item">
                  <div className="stat-icon-modern" style={{ color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="stat-value-modern">{stat.value}</div>
                    <div className="stat-label-modern">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Section */}
          <div className="hero-right">
            <div className="map-container-modern">
              <MapContainer
                center={[17.385, 78.4867]} // Hyderabad
                zoom={12}
                style={{ height: '100%', width: '100%', borderRadius: '20px' }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <Marker position={[17.385, 78.4867]}>
                  <Popup>Hyderabad - Your Location</Popup>
                </Marker>
              </MapContainer>
              
              {/* Floating Location Badges */}
              <div className="location-float location-float-1">
                <MapPin size={14} />
                <span>12 Gigs Nearby</span>
              </div>
              <div className="location-float location-float-2">
                <MapPin size={14} />
                <span>5 Creators Online</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-modern">
        <h2 className="section-title-modern">Browse Categories</h2>
        <div className="categories-scroll">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name.toLowerCase())}
              className={`category-card-modern ${selectedCategory === cat.name.toLowerCase() ? 'active' : ''}`}
              style={{ '--cat-gradient': cat.gradient }}
            >
              <div className="category-icon-modern"></div>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

     {/* Sort Dropdown */}
<div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
  <label style={{ fontWeight: '600' }}>Sort By:</label>
  <select 
    value={sortBy} 
    onChange={(e) => setSortBy(e.target.value)}
    style={{
      padding: '10px 14px',
      border: '2px solid #e5e5e5',
      borderRadius: '10px',
      fontSize: '14px',
      cursor: 'pointer'
    }}
  >
    <option value="newest">Newest First</option>
    <option value="price-low">Price: Low to High</option>
    <option value="price-high">Price: High to Low</option>
  </select>
</div>

      {/* Gigs Grid */}
      <section className="gigs-modern">
        <div className="section-header-modern">
          <div>
            <h2 className="section-title-modern">Featured Gigs</h2>
            <p className="section-subtitle-modern">{filteredGigs.length} gigs available</p>
          </div>
          {user.account_type === 'creator' && (
            <a href="/create-gig" className="btn-gradient">+ Post a Gig</a>
          )}
        </div>

        {loading ? (
          <div className="loading-modern">
            <div className="spinner-modern"></div>
            <p>Loading gigs...</p>
          </div>
        ) : filteredGigs.length === 0 ? (
          <div className="empty-modern">
            <Briefcase size={64} className="empty-icon-modern" />
            <h3>No gigs found</h3>
            <p>Try adjusting your search</p>
          </div>
        ) : (
          <div className="gigs-grid-modern">
  {filteredGigs.map((gig, idx) => (
    <div 
      key={gig._id} 
      className="gig-card-modern" 
      style={{ animationDelay: `${idx * 0.1}s`, cursor: 'pointer' }}
      onClick={() => navigate(`/gig/${gig._id}`)}
    >
      <div className="gig-image-modern" style={{
        background: categories.find(c => c.name.toLowerCase() === gig.category.toLowerCase())?.gradient || categories[0].gradient
      }}>
        <span className="gig-category-badge">{gig.category}</span>
      </div>
      
      <div className="gig-content-modern">
        <h3 className="gig-title-modern">{gig.title}</h3>
        <p className="gig-desc-modern">{gig.description.substring(0, 100)}...</p>
        
        <div className="gig-meta-modern">
          <div className="gig-rating-modern">
            <Star size={14} fill="#fbbf24" stroke="none" />
            <span>4.9</span>
          </div>
          <div className="gig-duration-modern">
            <Clock size={14} />
            <span>{gig.duration}</span>
          </div>
        </div>

        <div className="gig-footer-modern">
          <div className="gig-price-modern">
            <span className="price-from">From</span>
            <span className="price-amount">₹{gig.price}</span>
          </div>
          <button className="btn-view-modern">View</button>
        </div>
      </div>
    </div>
  ))}
</div>

        )}
      </section>

      {/* Top Creators */}
      <section className="creators-modern">
        <h2 className="section-title-modern">Top Creators</h2>
        <div className="creators-grid">
          {topCreators.map((creator, idx) => (
            <div key={idx} className="creator-card">
              <div className="creator-avatar" style={{
                background: categories[idx]?.gradient || categories[0].gradient
              }}>
                {creator.name.charAt(0)}
              </div>
              <h4>{creator.name}</h4>
              <p>{creator.role}</p>
              <div className="creator-stats">
                <span><Star size={12} fill="#fbbf24" stroke="none" /> {creator.rating}</span>
                <span>{creator.jobs} jobs</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
