import { useState } from 'react';
import axios from 'axios';

export default function CreateGig() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    duration: '',
    tags: '',
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim());
      
      await axios.post(
        'http://localhost:5000/api/gigs/create',
        {
          ...formData,
          price: parseFloat(formData.price),
          tags: tagsArray,
          images: []
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setMessage('✅ Gig created successfully!');
      setFormData({ title: '', description: '', category: '', price: '', duration: '', tags: '' });
    } catch (error) {
      setMessage('❌ ' + (error.response?.data?.message || 'Failed to create gig'));
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return <div style={{ padding: '20px', color: 'red' }}>Please login first!</div>;
  }

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Create New Gig</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Gig Title" value={formData.title} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required rows="5" style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input type="number" name="price" placeholder="Price (₹)" value={formData.price} onChange={handleChange} required step="0.01" style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input type="text" name="duration" placeholder="Duration (e.g., 5 days)" value={formData.duration} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input type="text" name="tags" placeholder="Tags (comma-separated)" value={formData.tags} onChange={handleChange} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {loading ? 'Creating...' : 'Create Gig'}
        </button>
      </form>
      {message && <p style={{ marginTop: '10px', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
}
