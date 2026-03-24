import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await axios.post('http://localhost:5001/api/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResults(res.data.results);
    } catch (err) {
      alert('Upload failed. Ensure the backend is running and PDF is valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center"
        style={{ marginBottom: '3rem', textAlign: 'center' }}
      >
        <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>AI Resume Analyzer</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Upload your resume in PDF format and let our AI extract your skills and score your profile.
        </p>
      </motion.div>

      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <input 
          type="file" 
          id="resume-upload" 
          hidden 
          onChange={handleFileChange} 
          accept="application/pdf"
        />
        <label 
          htmlFor="resume-upload" 
          style={{ 
            display: 'block', 
            border: '2px dashed var(--glass-border)', 
            padding: '3rem', 
            borderRadius: '1rem', 
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
        >
          {file ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <FileText size={48} color="var(--primary)" />
              <span style={{ fontWeight: 600 }}>{file.name}</span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <Upload size={48} color="var(--text-muted)" />
              <span style={{ color: 'var(--text-muted)' }}>Click to select or drag and drop</span>
            </div>
          )}
        </label>

        <button 
          onClick={handleUpload}
          className="btn-primary" 
          disabled={!file || loading}
          style={{ width: '100%', marginTop: '2rem', justifyContent: 'center' }}
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Analyze Resume'}
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: '3rem' }}
          >
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem' }}>Analysis Results</h3>
                <div style={{ background: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '2rem', fontWeight: 'bold' }}>
                  Score: {results.score}/100
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Extracted Skills</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {results.skills.map((skill, i) => (
                    <span key={i} style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem 1rem', borderRadius: '0.5rem', color: 'var(--primary)', border: '1px solid var(--primary)' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Text Preview</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '0.5rem' }}>
                  "{results.text_preview}..."
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UploadPage;
