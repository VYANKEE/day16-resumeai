import { useState } from 'react';
import { auth, storage, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore'; 
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { extractTextFromPDF } from '../pdfUtils';
import { analyzeResume } from '../ai';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import toast from 'react-hot-toast';
import { UploadCloud, Loader2, LogOut, FileCheck } from 'lucide-react';

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleAnalyze = async () => {
    if (!file) return toast.error("Please upload a PDF first");
    
    setLoading(true); // Start Loading
    setAnalysis(''); // Clear previous result

    try {
      // 1. Text Extraction
      const text = await extractTextFromPDF(file);
      
      // 2. AI Analysis
      const result = await analyzeResume(text);
      setAnalysis(result);

      // 3. Background Save (Upload & DB)
      // Hum wait nahi karenge taaki user ko result jaldi dikhe
      const storageRef = ref(storage, `resumes/${user.uid}/${Date.now()}_${file.name}`);
      uploadBytes(storageRef, file).then(async () => {
         const url = await getDownloadURL(storageRef);
         await addDoc(collection(db, "analyses"), {
            userId: user.uid,
            fileUrl: url,
            fileName: file.name,
            aiResponse: result,
            createdAt: new Date()
         });
      });

      toast.success("Analysis Ready!");

    } catch (err) {
      console.error(err);
      toast.error("Error: " + err.message);
    } finally {
      setLoading(false); // Stop Loading
    }
  };

  return (
    <div className="container">
      {/* Navbar with Optimized Sign Out */}
      <nav style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', marginBottom: '40px'}}>
        <div style={{fontSize: '1.8rem', fontWeight: '800', fontFamily: 'Space Grotesk', letterSpacing: '-1px'}}>
          RESUME<span style={{color: 'var(--primary)'}}>.AI</span>
        </div>
        
        <button 
          onClick={() => { signOut(auth); navigate('/'); }} 
          className="btn-logout"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </nav>

      <div style={{maxWidth: '800px', margin: '0 auto', width: '100%'}}>
        
        {/* Upload Section */}
        <div className="glass-card">
          <div className="upload-area" onClick={() => document.getElementById('fileIn').click()}>
            {file ? (
              <div style={{color: 'var(--primary)', display:'flex', flexDirection:'column', alignItems:'center'}}>
                <FileCheck size={50} style={{marginBottom:'15px'}} />
                <h3 style={{color: 'white'}}>{file.name}</h3>
                <p>Ready to analyze</p>
              </div>
            ) : (
              <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                <UploadCloud size={50} style={{marginBottom:'15px', color:'var(--text-muted)'}} />
                <h3 style={{color: 'white'}}>Click to Upload Resume</h3>
                <p>Supports PDF Format Only</p>
              </div>
            )}
          </div>
          
          <input 
            id="fileIn" 
            type="file" 
            accept=".pdf" 
            style={{display: 'none'}} 
            onChange={(e) => setFile(e.target.files[0])} 
          />

          <button 
            className="btn-primary" 
            style={{width: '100%', marginTop: '30px', height: '50px'}} 
            onClick={handleAnalyze} 
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="spin" size={24} /> 
                <span style={{marginLeft: '10px'}}>Analyzing...</span>
              </>
            ) : (
              "Run Professional Scan"
            )}
          </button>
        </div>

        {/* Results Section */}
        {analysis && (
          <div className="glass-card" style={{marginTop: '30px', animation: 'fadeIn 0.5s ease'}}>
            <h2 style={{display:'flex', alignItems:'center', gap:'12px', color: 'var(--primary)'}}>
              <span>📝</span> Analysis Report
            </h2>
            <div className="markdown-body">
              <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}