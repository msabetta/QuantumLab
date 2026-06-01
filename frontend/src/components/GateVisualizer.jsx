import React, { useState, useEffect } from 'react';
import '../styles/GateVisualizer.css';

const GateVisualizer = () => {
  const [gates, setGates] = useState({});
  const [selectedGate, setSelectedGate] = useState('pauli_x');
  const [customParams, setCustomParams] = useState({
    theta: 1.57,
    phi: 0,
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGates();
  }, []);

  const fetchGates = async () => {
    try {
      const singleQubitRes = await fetch('http://localhost:8000/api/gates/single-qubit');
      const twoQubitRes = await fetch('http://localhost:8000/api/gates/two-qubit');

      const singleQubit = await singleQubitRes.json();
      const twoQubit = await twoQubitRes.json();

      setGates({ ...singleQubit, ...twoQubit });
    } catch (err) {
      setError('Failed to fetch gates');
    }
  };

  const formatMatrix = (matrix) => {
    if (!matrix || !Array.isArray(matrix)) return '';

    return matrix
      .map((row) =>
        row
          .map((cell) => {
            let real, imag;
            if (typeof cell === 'number') {
              real = cell;
              imag = 0;
            } else if (Array.isArray(cell)) {
              real = cell[0];
              imag = cell[1];
            } else if (cell && typeof cell === 'object') {
              real = cell.real !== undefined ? cell.real : 0;
              imag = cell.imag !== undefined ? cell.imag : 0;
            } else {
              real = 0;
              imag = 0;
            }

            // Ensure real and imag are numbers
            if (real === undefined || real === null) {
              real = 0;
            }
            if (typeof real !== 'number') {
              real = Number(real) || 0;
            }
            if (typeof imag !== 'number') {
              imag = Number(imag) || 0;
            }
            if (Math.abs(imag) < 1e-10) {
              return real.toFixed(3);
            }
            const sign = imag >= 0 ? '+' : '-';
            return `${real.toFixed(3)}${sign}${Math.abs(imag).toFixed(3)}i`;
          })
          .join('  ')
      )
      .join('\n');
  };

  const gateDescriptions = {
    pauli_x: 'Pauli X (NOT gate) - Flips the qubit state',
    pauli_y: 'Pauli Y - Combined flip with phase',
    pauli_z: 'Pauli Z - Phase flip gate',
    hadamard: 'Hadamard - Creates superposition',
    phase_gate: 'Phase gate - Applies a relative phase',
    t_gate: 'T gate - π/8 rotation',
    cnot: 'Controlled-NOT - Two-qubit gate',
    swap: 'SWAP - Exchanges qubit states',
    controlled_z: 'Controlled-Z - Phase control gate',
    ising_coupling: 'Ising coupling - Two-qubit interaction',
  };

  return (
    <section className="gate-section">
      <h2>Quantum Gate Visualizer</h2>

      <div className="gate-container">
        <div className="gate-selector">
          <h3>Available Gates</h3>
          <div className="gate-buttons">
            {Object.keys(gates).map((gateName) => (
              <button
                key={gateName}
                className={`gate-btn ${selectedGate === gateName ? 'active' : ''}`}
                onClick={() => setSelectedGate(gateName)}
              >
                {gateName}
              </button>
            ))}
          </div>
        </div>

        <div className="gate-display">
          <h3>{selectedGate}</h3>
          <p className="gate-description">
            {gateDescriptions[selectedGate] || 'Quantum gate'}
          </p>

          {selectedGate && gates[selectedGate] ? (
            <div className="gate-matrix">
              <h4>Unitary Matrix</h4>
              <pre>{formatMatrix(gates[selectedGate])}</pre>
            </div>
          ) : null}

          <div className="gate-properties">
            <h4>Properties</h4>
            {selectedGate.startsWith('r') ? (
              <div className="param-group">
                <label>
                  Angle (θ):
                  <input
                    type="number"
                    value={customParams.theta}
                    onChange={(e) =>
                      setCustomParams({
                        ...customParams,
                        theta: parseFloat(e.target.value),
                      })
                    }
                    step="0.1"
                    min="0"
                    max={2 * Math.PI}
                  />
                </label>
              </div>
            ) : null}

            <div className="property-list">
              <p>
                <strong>Unitary:</strong> Yes
              </p>
              <p>
                <strong>Hermitian:</strong>{' '}
                {['pauli_x', 'pauli_y', 'pauli_z', 'hadamard'].includes(selectedGate)
                  ? 'Yes'
                  : 'No'}
              </p>
              <p>
                <strong>Reversible:</strong> Yes
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="gate-info">
        <h3>Gate Information</h3>
        <div className="info-grid">
          <div className="info-card">
            <h4>Single-Qubit Gates</h4>
            <p>
              Operate on one qubit at a time. Include Pauli gates, Hadamard,
              rotations (RX, RY, RZ), and phase gates.
            </p>
          </div>

          <div className="info-card">
            <h4>Two-Qubit Gates</h4>
            <p>
              Create entanglement between qubits. Include CNOT, SWAP, and
              controlled operations.
            </p>
          </div>

          <div className="info-card">
            <h4>Universal Gate Set</h4>
            <p>
              Any quantum operation can be approximated using Hadamard, T gate,
              and CNOT gates.
            </p>
          </div>

          <div className="info-card">
            <h4>Bloch Sphere</h4>
            <p>
              Single-qubit gates correspond to rotations on the Bloch sphere.
              Use rotations (RX, RY, RZ) for precise control.
            </p>
          </div>
        </div>
      </section>

      {error && <div className="error-box">{error}</div>}
    </section>
  );
};

export default GateVisualizer;