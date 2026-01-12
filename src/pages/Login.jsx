import { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LogIn } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="container center-content">
      <div className="glass-card" style={{width: '100%', maxWidth: '450px'}}>
        <h2 style={{textAlign: 'center', marginBottom:'30px', color: 'white'}}>Sign In</h2>
        
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email Address" 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
          <button className="btn-primary">
            <LogIn size={18} /> Sign In
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '20px', color: '#9ca3af'}}>
          Don't have an account? <Link to="/register" style={{color: '#3b82f6', fontWeight:'600'}}>Create one</Link>
        </p>
      </div>
    </div>
  );
}