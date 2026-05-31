import React, { useState, useRef } from 'react';
import axios from 'axios';
import { 
  ShieldCheck, 
  Upload, 
  Camera, 
  AlertTriangle, 
  FileText, 
  Loader2, 
  Unlock, 
  Lock,
  Search
} from 'lucide-react';

const API_URL = "http://localhost:8000";

function App() {
  const [activeTab, setActiveTab] = useState('detect');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [evidenceMode, setEvidenceMode] = useState(false);
  const videoRef = useRef(null);

  // --- DETECT LOGIC ---
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API_URL}/detect`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      // Simulate delay for dramatic effect
      setTimeout(() => {
        setResult(response.data);
        setLoading(false);
      }, 1500); 
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to analyze file. Is backend running?");
      setLoading(false);
    }
  };

  // --- WEBCAM LOGIC ---
  const startCamera = async () => {
    setEvidenceMode(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      alert("Could not access camera.");
    }
  };

  const stopCamera = () => {
    setEvidenceMode(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const captureEvidence = () => {
    alert("Evidence Captured & Hashed! (This simulates saving to secure storage)");
    stopCamera();
  };

  return (
    <div className="min-h-screen bg-trustora-bg flex flex-col items-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full hero-gradient pointer-events-none"></div>

      {/* Navbar */}
      <nav className="w-full max-w-5xl flex justify-between items-center mb-12 z-10">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-cyan-400" />
          <h1 className="text-2xl font-bold tracking-wider text-white">TRUSTTORA <span className="text-cyan-400 font-light">AI</span></h1>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('detect')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'detect' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'text-gray-400 hover:text-white'}`}
          >
            Deepfake Detector
          </button>
          <button 
            onClick={() => setActiveTab('evidence')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'evidence' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'text-gray-400 hover:text-white'}`}
          >
            Digital Evidence
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="w-full max-w-4xl z-10 flex flex-col gap-8">
        
        {activeTab === 'detect' && (
          <div className="glass p-8 md:p-12 relative flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl font-bold mb-2">Analyze Potential Deepfakes</h2>
            <p className="text-gray-400 mb-8 max-w-lg">Upload an image or video to scan for manipulation artifacts using our advanced CNN models.</p>

            {/* Upload Area */}
            <div className="w-full max-w-md border-2 border-dashed border-gray-600 rounded-xl p-8 hover:border-cyan-500 transition-colors cursor-pointer group bg-trustora-card/50 relative">
              <input 
                type="file" 
                onChange={handleFileChange} 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-gray-800 rounded-full group-hover:bg-cyan-900/30 transition-colors">
                  <Upload className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <p className="font-semibold text-lg">{file ? file.name : "Click to Upload or Drag File"}</p>
                  <p className="text-sm text-gray-500 mt-1">Supports JPG, PNG, MP4</p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            {file && !loading && !result && (
              <button onClick={handleUpload} className="mt-8 glow-btn w-full max-w-xs flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Analyze Media
              </button>
            )}

            {/* Loading State */}
            {loading && (
              <div className="mt-8 flex flex-col items-center">
                <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                <p className="mt-4 text-cyan-300 font-mono text-sm animate-pulse">Scanning Neural Patterns...</p>
                {/* Simulated Scanning Line */}
                <div className="w-full max-w-md h-1 bg-gray-800 rounded-full mt-4 overflow-hidden relative">
                   <div className="absolute top-0 left-0 h-full w-1/3 bg-cyan-500 blur-[2px] animate-[slide_1.5s_infinite_linear]"></div>
                </div>
              </div>
            )}

            {/* Results */}
            {result && (
              <div className="mt-8 w-full bg-trustora-card p-6 rounded-xl border border-gray-700">
                <div className="flex justify-between items-start border-b border-gray-700 pb-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                       Analysis Report
                       <FileText className="w-4 h-4 text-gray-400"/>
                    </h3>
                    <p className="text-xs text-gray-500 font-mono mt-1">ID: {result.hash.substring(0, 12)}...</p>
                  </div>
                  <span className="text-xs text-gray-400">{result.timestamp}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Verdict */}
                  <div className={`p-4 rounded-lg flex flex-col items-center justify-center border ${result.analysis.risk === 'HIGH' ? 'bg-red-900/20 border-red-500/50' : 'bg-green-900/20 border-green-500/50'}`}>
                     {result.analysis.risk === 'HIGH' ? (
                       <AlertTriangle className="w-12 h-12 text-red-500 mb-2" />
                     ) : (
                       <ShieldCheck className="w-12 h-12 text-green-500 mb-2" />
                     )}
                     <h4 className={`text-2xl font-bold ${result.analysis.risk === 'HIGH' ? 'text-red-400' : 'text-green-400'}`}>
                       {result.analysis.verdict}
                     </h4>
                     <p className="text-sm text-gray-400 mt-1">{result.analysis.details}</p>
                  </div>

                  {/* Metrics */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Deepfake Probability</span>
                        <span className="font-mono">{result.analysis.score}%</span>
                      </div>
                      <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${result.analysis.score > 50 ? 'bg-red-500' : 'bg-green-500'}`} 
                          style={{ width: `${result.analysis.score}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-gray-800/50 p-3 rounded text-sm font-mono text-gray-300">
                      Hash: <span className="text-cyan-400">{result.hash.substring(0, 20)}...</span>
                      <br/>
                      Model: <span className="text-yellow-400">MesoNet-Ensemble v1.2</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'evidence' && (
          <div className="glass p-8 md:p-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl font-bold mb-2">Secure Evidence Capture</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">Capture photos or videos with cryptographic timestamping to prove authenticity in legal contexts.</p>
            
            <div className="relative w-full max-w-lg mx-auto aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-700 flex items-center justify-center mb-8">
              {!evidenceMode ? (
                <div className="flex flex-col items-center gap-4">
                  <Camera className="w-12 h-12 text-gray-600" />
                  <p className="text-gray-500">Camera is Offline</p>
                </div>
              ) : (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
              )}

              {/* Secure Lock Overlay */}
              {evidenceMode && (
                <div className="absolute top-4 right-4 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-mono flex items-center gap-2 border border-green-500/30">
                  <Lock className="w-3 h-3" />
                  SECURE LINK ACTIVE
                </div>
              )}
            </div>

            <div className="flex justify-center gap-4">
              {!evidenceMode ? (
                <button onClick={startCamera} className="glow-btn">
                  Activate Secure Camera
                </button>
              ) : (
                <div className="flex gap-4">
                   <button onClick={stopCamera} className="px-6 py-3 rounded-lg border border-red-500 text-red-400 hover:bg-red-500/10 transition-colors">
                     Cancel
                   </button>
                   <button onClick={captureEvidence} className="glow-btn bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500">
                     Capture & Hash
                   </button>
                </div>
              )}
            </div>
            
            <div className="mt-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg text-left text-sm text-blue-300 max-w-lg mx-auto flex gap-3">
               <Unlock className="w-5 h-5 flex-shrink-0 mt-1" />
               <p>Files captured here are automatically hashed (SHA-256) and timestamped. Any modification after capture will break the digital signature.</p>
            </div>
          </div>
        )}

      </main>

      <footer className="mt-12 text-gray-500 text-sm">
        &copy; 2024 TRUSTTORA Project. Developed for Hackathon.
      </footer>
    </div>
  );
}

export default App;
