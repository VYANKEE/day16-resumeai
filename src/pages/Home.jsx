import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileText, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container center-content">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div style={{marginBottom: '20px', display:'inline-block', padding:'5px 15px', borderRadius:'20px', background:'rgba(59,130,246,0.1)', color:'#60a5fa', fontSize:'0.9rem', fontWeight:'600'}}>
          ✨ AI-Powered Resume Analysis
        </div>
        <h1>Unlock Your Career Potential<br />with Artificial Intelligence</h1>
        <p style={{maxWidth: '600px', margin: '20px auto 40px'}}>
          Stop guessing why you aren't getting interviews. Our advanced AI scans your resume, 
          identifies weaknesses, and provides actionable improvements in seconds.
        </p>
        
        <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <button className="btn-primary" onClick={() => navigate('/login')}>
            Start Free Analysis <ArrowRight size={20} />
          </button>
          <button className="btn-outline" onClick={() => window.open('https://github.com', '_blank')}>
            View on GitHub
          </button>
        </div>

        {/* Feature Grid */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '80px', textAlign:'left'}}>
          <FeatureCard 
            icon={<FileText color="#3b82f6"/>} 
            title="Deep Parsing" 
            desc="Extracts skills, experience, and education from complex PDF layouts instantly." 
          />
          <FeatureCard 
            icon={<Sparkles color="#8b5cf6"/>} 
            title="Smart Feedback" 
            desc="Get specific advice on executive summaries, bullet points, and keywords." 
          />
          <FeatureCard 
            icon={<ShieldCheck color="#10b981"/>} 
            title="Private & Secure" 
            desc="Your data is encrypted. We analyze securely and keep your history private." 
          />
        </div>
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass-card" style={{padding: '30px'}}>
      <div style={{marginBottom: '15px'}}>{icon}</div>
      <h3 style={{fontSize: '1.2rem', marginBottom: '10px'}}>{title}</h3>
      <p style={{fontSize: '0.9rem'}}>{desc}</p>
    </div>
  )
}