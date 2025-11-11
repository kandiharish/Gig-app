import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Signup from './components/Signup';
import Login from './components/Login';
import CreateGig from './components/CreateGig';
import Home from './pages/Home';
import GigDetail from './pages/GigDetail';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Chat from './pages/Chat';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-gig" element={<CreateGig />} />
        <Route path="/gig/:id" element={<GigDetail />} />
        <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/profile" element={<Profile />} />
 <Route path="/chat" element={<Chat />} />


      </Routes>
    </Router>
  );
}
