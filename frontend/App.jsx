import React, { useState, useEffect } from 'react';
import './App.css';
import BlochSphereViewer from './src/components/BlochSphereViewer';
import AlgorithmRunner from './src/components/AlgorithmRunner';
import GateVisualizer from './src/components/GateVisualizer';
import Navigation from './src/components/Navigation';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [apiStatus, setApiStatus] = useState('unknown');

  useEffect(() => {
    // Check API health
    fetch('http://localhost:8000/api/health')
      .then(res => res.json())
      .then(() => setApiStatus('connected'))
      .catch(() => setApiStatus('disconnected'));
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔬 QuantumLab</h1>
        <p>Comprehensive Quantum Computing Simulation Platform</p>
        <div className={`api-status ${apiStatus}`}>
          {apiStatus === 'connected' ? '✓ Connected' : '✗ Disconnected'}
        </div>
      </header>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="app-main">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'bloch' && <BlochSphereViewer />}
        {activeTab === 'algorithms' && <AlgorithmRunner />}
        {activeTab === 'gates' && <GateVisualizer />}
        {activeTab === 'docs' && <Documentation />}
      </main>
    </div>
  );
}

function Dashboard() {
  return (
    <section className="dashboard">
      <div className="dashboard-grid">
        <div className="card featured">
          <h2>Welcome to QuantumLab</h2>
          <p>
            Explore the frontier of quantum computing with our comprehensive
            simulation platform. From fundamental qubit operations to advanced
            quantum algorithms, everything is at your fingertips.
          </p>
          <div className="features">
            <h3>Key Features</h3>
            <ul>
              <li>🌐 Interactive Bloch Sphere Visualization</li>
              <li>⚡ Quantum Gate Library (Single & Two-Qubit)</li>
              <li>🔍 Advanced Quantum Algorithms</li>
              <li>📊 Real-time State Evolution</li>
              <li>🎯 Parameter Optimization Tools</li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h3>Quick Start</h3>
          <ol>
            <li>Visualize qubit states in <strong>Bloch Sphere</strong></li>
            <li>Run quantum algorithms in <strong>Algorithms</strong></li>
            <li>Study gate operations in <strong>Gates</strong></li>
            <li>Read detailed docs in <strong>Documentation</strong></li>
          </ol>
        </div>

        <div className="card">
          <h3>Featured Algorithms</h3>
          <ul className="algo-list">
            <li><strong>Deutsch Algorithm</strong> - Determine function type</li>
            <li><strong>Grover Search</strong> - Quantum database search</li>
            <li><strong>QPE</strong> - Phase estimation</li>
            <li><strong>VQE</strong> - Variational eigensolver</li>
            <li><strong>Shor</strong> - Period finding</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Documentation() {
  return (
    <section className="documentation">
      <div className="doc-content">
        <h2>QuantumLab Documentation</h2>

        <section className="doc-section">
          <h3>1. Quantum Gates</h3>
          <p>
            Quantum gates are the building blocks of quantum circuits. They manipulate
            the quantum state of qubits through unitary transformations.
          </p>
          <div className="code-block">
            <pre>{`// Pauli Gates
X: Bit flip (NOT gate)
Y: Combined flip with phase
Z: Phase flip

// Rotations
RX(θ): Rotation around X-axis
RY(θ): Rotation around Y-axis
RZ(θ): Rotation around Z-axis

// Two-Qubit Gates
CNOT: Controlled NOT
SWAP: Exchange qubit states
CZ: Controlled Phase`}</pre>
          </div>
        </section>

        <section className="doc-section">
          <h3>2. Deutsch Algorithm</h3>
          <p>
            Determines whether a black-box function is constant or balanced
            using only one function call (vs 2 classical calls).
          </p>
          <div className="algorithm-info">
            <strong>Complexity:</strong> O(1) quantum vs O(n) classical
          </div>
        </section>

        <section className="doc-section">
          <h3>3. Grover's Algorithm</h3>
          <p>
            Provides quadratic speedup for unstructured search problems.
            Searches through N items in O(√N) time.
          </p>
          <div className="algorithm-info">
            <strong>Applications:</strong> Database search, optimization problems
          </div>
        </section>

        <section className="doc-section">
          <h3>4. Quantum Phase Estimation</h3>
          <p>
            Estimates the eigenvalues of a unitary operator. Core subroutine
            for many advanced quantum algorithms.
          </p>
        </section>

        <section className="doc-section">
          <h3>5. Bloch Sphere</h3>
          <p>
            Geometric representation of single-qubit states. Points on the
            sphere represent pure quantum states.
          </p>
          <div className="algorithm-info">
            <strong>Coordinates:</strong> (x, y, z) where x²+y²+z² = 1
          </div>
        </section>
      </div>
    </section>
  );
}

export default App;