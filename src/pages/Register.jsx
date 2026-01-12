import { useState } from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { UserPlus } from 'lucide-react';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container center-content">
      <div className="glass-card" style={{width: '100%', maxWidth: '450px'}}>
        <h2 style={{textAlign: 'center', marginBottom:'30px', color: 'white'}}>Create Account</h2>
        
        <form onSubmit={handleRegister}>
          <input 
            type="email" 
            placeholder="Email Address" 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Create Password" 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
          <button className="btn-primary">
            <UserPlus size={18} /> Create Account
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '20px', color: '#9ca3af'}}>
          Already have an account? <Link to="/login" style={{color: '#3b82f6', fontWeight:'600'}}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}