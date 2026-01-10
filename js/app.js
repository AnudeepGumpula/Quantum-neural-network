
const { useState, useEffect, useRef } = React;

// SVG Icon Components
const Play = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const Pause = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="4" width="4" height="16"></rect>
    <rect x="14" y="4" width="4" height="16"></rect>
  </svg>
);

const RotateCcw = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10"></polyline>
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
  </svg>
);

const Info = () => (
  <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const Zap = () => (
  <svg className="icon icon-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const Brain = () => (
  <svg className="icon-lg icon-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path>
  </svg>
);

const QuantumNeuralNetwork = () => {
  const [selectedDataset, setSelectedDataset] = useState('circles');
  const canvasRef = useRef(null);
  const blochRef = useRef(null);
  
  // Dataset generators
  const datasets = {
    circles: {
      name: 'Concentric Circles',
      generate: (n) => {
        const data = [];
        for (let i = 0; i < n; i++) {
          const angle = Math.random() * Math.PI * 2;
          const r = Math.random();
          const label = r < 0.5 ? 0 : 1;
          const radius = label === 0 ? r * 0.4 : 0.5 + r * 0.4;
          data.push({
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            label
          });
        }
        return data;
      }
    },
    xor: {
      name: 'XOR Pattern',
      generate: (n) => {
        const data = [];
        for (let i = 0; i < n; i++) {
          const x = Math.random() * 2 - 1;
          const y = Math.random() * 2 - 1;
          const label = (x > 0) !== (y > 0) ? 1 : 0;
          data.push({ x, y, label });
        }
        return data;
      }
    },
    spiral: {
      name: 'Spiral',
      generate: (n) => {
        const data = [];
        for (let i = 0; i < n; i++) {
          const label = i % 2;
          const r = (i / n) * 0.8;
          const t = (i / n) * Math.PI * 4 + label * Math.PI;
          data.push({
            x: Math.cos(t) * r,
            y: Math.sin(t) * r,
            label
          });
        }
        return data;
      }
    }
  };
  const [trainingData, setTrainingData] = useState([]);
  const {
  params: quantumParams,
  epoch,
  isTraining,
  quantumAccuracy,
  classicalAccuracy,
  setIsTraining,
  reset,
  setData,
  quantumCircuit
  } = useQuantumTrainer(trainingData);


  
  useEffect(() => {
  const data = datasets[selectedDataset].generate(100);
  setTrainingData(data);
  setData(data);
  }, [selectedDataset]);


  // Draw classification visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const size = 300;
    canvas.width = size;
    canvas.height = size;
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);
    
    const resolution = 50;
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = (i / resolution) * 2 - 1;
        const y = (j / resolution) * 2 - 1;
        const pred = quantumCircuit(x, y, quantumParams);
        ctx.fillStyle = pred === 1 ? 'rgba(139, 92, 246, 0.2)' : 'rgba(59, 130, 246, 0.2)';
        ctx.fillRect(i * (size / resolution), j * (size / resolution), 
                     size / resolution, size / resolution);
      }
    }
    
    trainingData.forEach(point => {
      const px = ((point.x + 1) / 2) * size;
      const py = ((point.y + 1) / 2) * size;
      
      ctx.fillStyle = point.label === 1 ? '#a78bfa' : '#60a5fa';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.strokeStyle = point.label === 1 ? '#8b5cf6' : '#3b82f6';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }, [trainingData, quantumParams, epoch]);

  // Draw Bloch sphere
  useEffect(() => {
    const canvas = blochRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const size = 200;
    canvas.width = size;
    canvas.height = size;
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);
    
    const cx = size / 2;
    const cy = size / 2;
    const r = 70;
    
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r - 10);
    ctx.lineTo(cx, cy + r + 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r - 10, cy);
    ctx.lineTo(cx + r + 10, cy);
    ctx.stroke();
    
    const theta = quantumParams.theta1;
    const phi = quantumParams.phi1;
    const x = r * Math.sin(theta) * Math.cos(phi);
    const y = r * Math.sin(theta) * Math.sin(phi);
    const z = r * Math.cos(theta);
    
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + x, cy - z);
    ctx.stroke();
    
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.arc(cx + x, cy - z, 6, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px monospace';
    ctx.fillText('|0⟩', cx - 15, cy - r - 15);
    ctx.fillText('|1⟩', cx - 15, cy + r + 25);
  }, [quantumParams, epoch]);

  return (
    <div className="app-container">
      <div className="max-w-7xl">
        <div className="header">
          <h1 className="title">Quantum Neural Network Explorer</h1>
          <p className="subtitle">Train a quantum circuit to classify data patterns</p>
        </div>

        <div className="info-banner">
          <Info />
          <div className="info-text">
            <strong>How it works:</strong> This quantum neural network uses parameterized quantum gates to learn classification boundaries. 
            Watch as the quantum circuit adjusts its parameters to separate different data classes!
          </div>
        </div>

        <div className="grid grid-cols-1 lg-grid-cols-3">
          <div className="space-y-6">
            <div className="card">
              <h2 className="card-header">
                <Zap />
                Training Controls
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="form-label">Dataset</label>
                  <select 
                    value={selectedDataset}
                    onChange={(e) => setSelectedDataset(e.target.value)}
                    className="form-select"
                    disabled={isTraining}
                  >
                    {Object.entries(datasets).map(([key, val]) => (
                      <option key={key} value={key}>{val.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setIsTraining(!isTraining)}
                    disabled={epoch >= 100}
                    className="btn btn-primary flex-1"
                  >
                    {isTraining ? <Pause /> : <Play />}
                    {isTraining ? 'Pause' : 'Train'}
                  </button>
                  <button onClick={reset} className="btn btn-secondary">
                    <RotateCcw />
                    Reset
                  </button>
                </div>

                <div className="progress-container">
                  <div className="progress-label">
                    <span>Epoch</span>
                    <span>{epoch} / 100</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${epoch}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Qubit State (Bloch Sphere)</h3>
              <div className="canvas-container">
                <canvas ref={blochRef} />
              </div>
              <p className="text-xs text-center mt-3" style={{color: 'var(--color-slate-400)'}}>
                Visualization of the quantum state on the Bloch sphere
              </p>
            </div>

            <div className="card">
              <h3 className="card-title">Quantum Circuit</h3>
              <div className="circuit-diagram space-y-3">
                <div className="circuit-row">
                  <span className="circuit-qubit">q0:</span>
                  <div className="circuit-line circuit-line-purple" />
                  <span className="circuit-gate circuit-gate-purple">Ry(θ₁)</span>
                  <div className="circuit-line circuit-line-purple" />
                </div>
                <div className="circuit-row">
                  <span className="circuit-qubit-blue">q1:</span>
                  <div className="circuit-line circuit-line-blue" />
                  <span className="circuit-gate circuit-gate-blue">Ry(θ₂)</span>
                  <div className="circuit-line circuit-line-blue" />
                </div>
                <div className="circuit-note">
                  CNOT + Ry(θ₃) gates applied
                </div>
              </div>
            </div>
          </div>

          <div className="lg-col-span-2 space-y-6">
            <div className="card">
              <h2 className="card-header">Classification Visualization</h2>
              <div className="canvas-container">
                <canvas ref={canvasRef} />
              </div>
              <div className="legend">
                <div className="legend-item">
                  <div className="legend-dot legend-dot-blue" />
                  <span style={{color: 'var(--color-slate-300)'}}>Class 0</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot legend-dot-purple" />
                  <span style={{color: 'var(--color-slate-300)'}}>Class 1</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="metric-card metric-card-quantum">
                <div className="metric-header">
                  <Zap />
                  <h3 className="card-title" style={{marginBottom: 0}}>Quantum Network</h3>
                </div>
                <div className="metric-value metric-value-quantum">
                  {quantumAccuracy.toFixed(1)}%
                </div>
                <div className="metric-label">Classification Accuracy</div>
                <div className="metric-description">
                  Uses superposition and entanglement for enhanced learning
                </div>
              </div>

              <div className="metric-card metric-card-classical">
                <div className="metric-header">
                  <Brain />
                  <h3 className="card-title" style={{marginBottom: 0}}>Classical Network</h3>
                </div>
                <div className="metric-value metric-value-classical">
                  {classicalAccuracy.toFixed(1)}%
                </div>
                <div className="metric-label">Classification Accuracy</div>
                <div className="metric-description">
                  Traditional neural network for comparison
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Key Quantum Concepts</h3>
              <div className="concepts-grid">
                <div className="concept-item">
                  <h4 className="concept-purple">Superposition</h4>
                  <p>Qubits exist in multiple states simultaneously, allowing parallel processing of information.</p>
                </div> 
                <div className="concept-item">
                  <h4 className="concept-blue">Entanglement</h4>
                  <p>Quantum correlations between qubits enable complex pattern recognition.</p>
                </div>
                <div className="concept-item">
                  <h4 className="concept-green">Parameterized Gates</h4>
                  <p>Rotation angles (θ, φ) are adjusted during training, similar to weights in classical networks.</p>
                </div>
                <div className="concept-item">
                  <h4 className="concept-yellow">Measurement</h4>
                  <p>Collapsing quantum states to classical outputs for classification decisions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ReactDOM.render(<QuantumNeuralNetwork />, document.getElementById('root'));