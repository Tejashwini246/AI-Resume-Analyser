import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UploadPage from './pages/UploadPage';
import LoginPage from './pages/LoginPage';
import './index.css';

function App() {
  const [user, setUser] = React.useState(null);

  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
          <Route path="/upload" element={user ? <UploadPage /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to="/upload" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
