import React, { useState } from 'react';
import axios from 'axios';
import './Dashboard.css';

function Dashboard() {
  const [image, setImage] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(
        'http://localhost:8000/detect-fracture',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      setResults(response.data);
      setImage(URL.createObjectURL(file));
    } catch (err) {
      setError(err.response?.data?.message || 'Detection failed');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>🩻 HealAI - Fracture Detection</h1>
        <p>AI-powered X-ray analysis and fracture detection</p>
      </header>

      <div className="upload-section">
        <div className="upload-box">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            id="file-input"
            disabled={loading}
          />
          <label htmlFor="file-input">
            {loading ? '⏳ Processing...' : '📤 Click to Upload X-ray Image'}
          </label>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <p>🔄 Processing X-ray...</p>
          <div className="spinner"></div>
        </div>
      )}

      {error && (
        <div className="error-message">
          ❌ Error: {error}
        </div>
      )}

      {results && (
        <div className="results-section">
          <h2>📊 Detection Results</h2>
          
          {image && (
            <div className="image-preview">
              <img src={image} alt="Uploaded X-ray" />
            </div>
          )}

          <div className="results-info">
            <p><strong>Status:</strong> {results.status}</p>
            <p><strong>File:</strong> {results.filename}</p>
            <p><strong>Fractures Detected:</strong> {results.detections.length}</p>

            {results.detections.length > 0 && (
              <div className="detections">
                <h3>Detection Details:</h3>
                {results.detections.map((det, idx) => (
                  <div key={idx} className="detection-item">
                    <p>🔍 <strong>Fracture {idx + 1}:</strong></p>
                    <p>Type: {det.fracture_type}</p>
                    <p>Location: {det.location}</p>
                    <p>Severity: {det.severity}</p>
                    <p>Confidence: {(det.confidence * 100).toFixed(2)}%</p>
                  </div>
                ))}
              </div>
            )}

            {results.healing_prediction && (
              <div className="healing-info">
                <h3>⏱️ Healing Prediction:</h3>
                <p>Estimated Healing Time: <strong>{results.healing_prediction.estimated_weeks} weeks</strong></p>
                <p>Confidence: {(results.healing_prediction.confidence * 100).toFixed(2)}%</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;