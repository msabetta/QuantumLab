import React, { useState } from 'react';
import '../styles/AlgorithmRunner.css';

const AlgorithmRunner = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('deutsch');
  const [parameters, setParameters] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const algorithms = {
    deutsch: {
      name: 'Deutsch Algorithm',
      description: 'Determines if a function is constant or balanced',
      parameters: {
        oracle_type: { type: 'select', options: ['balanced', 'constant'] },
        oracle_name: { type: 'select', options: ['NOT', 'XOR'] },
      },
      defaultParams: { oracle_type: 'balanced', oracle_name: 'NOT' },
    },
    grover: {
      name: 'Grover Search',
      description: 'Quantum search in unstructured databases',
      parameters: {
        target_index: { type: 'number', min: 0, max: 7 },
        num_qubits: { type: 'number', min: 2, max: 5 },
      },
      defaultParams: { target_index: 3, num_qubits: 3 },
    },
    qpe: {
      name: 'Quantum Phase Estimation',
      description: 'Estimates eigenvalues of a unitary operator',
      parameters: {
        eigenvalue_phase: { type: 'number', min: 0, max: 6.28, step: 0.1 },
        num_qubits: { type: 'number', min: 2, max: 5 },
      },
      defaultParams: { eigenvalue_phase: 1.5, num_qubits: 3 },
    },
    vqe: {
      name: 'Variational Quantum Eigensolver',
      description: 'Finds minimum eigenvalue of a Hamiltonian',
      parameters: {
        initial_params: { type: 'textarea' },
        learning_rate: { type: 'number', min: 0.001, max: 0.1, step: 0.001 },
        iterations: { type: 'number', min: 10, max: 1000 },
      },
      defaultParams: { 
        initial_params: '[0.5, 1.0, 1.5]',
        learning_rate: 0.01,
        iterations: 100
      },
    },
    shor: {
      name: 'Shor Period Finding',
      description: 'Finds period for integer factorization',
      parameters: {
        n: { type: 'number', min: 5, max: 100 },
        num_qubits: { type: 'number', min: 4, max: 8 },
      },
      defaultParams: { n: 15, num_qubits: 8 },
    },
  };

  const currentAlgorithm = algorithms[selectedAlgorithm];

  const initializeParameters = (algoKey) => {
    setSelectedAlgorithm(algoKey);
    setParameters(algorithms[algoKey].defaultParams);
    setResult(null);
  };

  const runAlgorithm = async () => {
    setLoading(true);
    setError(null);

    try {
      let endpoint = '';
      let payload = {};

      // Parse parameters for API
      switch (selectedAlgorithm) {
        case 'deutsch':
          endpoint = '/api/algorithms/deutsch';
          payload = parameters;
          break;
        case 'grover':
          endpoint = '/api/algorithms/grover';
          payload = {
            target_index: parseInt(parameters.target_index),
            num_qubits: parseInt(parameters.num_qubits),
          };
          break;
        case 'qpe':
          endpoint = '/api/algorithms/qpe';
          payload = {
            eigenvalue_phase: parseFloat(parameters.eigenvalue_phase),
            num_qubits: parseInt(parameters.num_qubits),
          };
          break;
        case 'vqe':
          endpoint = '/api/algorithms/vqe';
          payload = {
            initial_params: JSON.parse(parameters.initial_params),
            learning_rate: parseFloat(parameters.learning_rate),
            iterations: parseInt(parameters.iterations),
          };
          break;
        case 'shor':
          endpoint = '/api/algorithms/shor';
          payload = {
            n: parseInt(parameters.n),
            num_qubits: parseInt(parameters.num_qubits),
          };
          break;
        default:
          throw new Error('Unknown algorithm');
      }

      const response = await fetch(`http://localhost:8000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="algorithm-section">
      <h2>Quantum Algorithms</h2>

      <div className="algo-container">
        <div className="algo-selector">
          <h3>Select Algorithm</h3>
          <div className="algo-buttons">
            {Object.entries(algorithms).map(([key, algo]) => (
              <button
                key={key}
                className={`algo-btn ${selectedAlgorithm === key ? 'active' : ''}`}
                onClick={() => initializeParameters(key)}
              >
                {algo.name}
              </button>
            ))}
          </div>
        </div>

        <div className="algo-panel">
          <div className="algo-info">
            <h3>{currentAlgorithm.name}</h3>
            <p>{currentAlgorithm.description}</p>
          </div>

          <div className="algo-parameters">
            <h3>Parameters</h3>
            {Object.entries(currentAlgorithm.parameters).map(([paramName, paramConfig]) => (
              <div key={paramName} className="param-group">
                <label>{paramName}</label>
                {paramConfig.type === 'select' ? (
                  <select
                    value={parameters[paramName] || ''}
                    onChange={(e) =>
                      setParameters({ ...parameters, [paramName]: e.target.value })
                    }
                  >
                    {paramConfig.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : paramConfig.type === 'textarea' ? (
                  <textarea
                    value={parameters[paramName] || ''}
                    onChange={(e) =>
                      setParameters({ ...parameters, [paramName]: e.target.value })
                    }
                    rows="4"
                  />
                ) : (
                  <input
                    type="number"
                    min={paramConfig.min}
                    max={paramConfig.max}
                    step={paramConfig.step || 1}
                    value={parameters[paramName] || ''}
                    onChange={(e) =>
                      setParameters({ ...parameters, [paramName]: e.target.value })
                    }
                  />
                )}
              </div>
            ))}
          </div>

          <button
            className="run-btn"
            onClick={runAlgorithm}
            disabled={loading}
          >
            {loading ? 'Running...' : 'Run Algorithm'}
          </button>

          {error && <div className="error-box">{error}</div>}

          {result && (
            <div className="result-box">
              <h3>Results</h3>
              <div className="result-content">
                <ResultDisplay result={result} algorithm={selectedAlgorithm} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ResultDisplay = ({ result, algorithm }) => {
  if (algorithm === 'deutsch') {
    return (
      <div>
        <p>
          <strong>Function Type:</strong> {result.result.type}
        </p>
        <p>P(0): {(result.result.probability_0 * 100).toFixed(1)}%</p>
        <p>P(1): {(result.result.probability_1 * 100).toFixed(1)}%</p>
      </div>
    );
  }

  if (algorithm === 'grover') {
    return (
      <div>
        <p>
          <strong>Best Match:</strong> Index {result.result.best_match}
        </p>
        <p>
          <strong>Probability:</strong> {(result.result.probability * 100).toFixed(1)}%
        </p>
        <p>
          <strong>Iterations:</strong> {result.result.iterations}
        </p>
        <details>
          <summary>All Probabilities</summary>
          <pre>{JSON.stringify(result.result.probabilities_all, null, 2)}</pre>
        </details>
      </div>
    );
  }

  if (algorithm === 'qpe') {
    return (
      <div>
        <p>
          <strong>Estimated Phase:</strong> {result.result.estimated_phase.toFixed(4)}
        </p>
        <p>
          <strong>True Phase:</strong> {result.result.true_phase.toFixed(4)}
        </p>
        <p>
          <strong>Error:</strong> {result.result.error.toFixed(6)}
        </p>
        <p>
          <strong>Binary Representation:</strong> {result.result.binary_representation.join('')}
        </p>
      </div>
    );
  }

  if (algorithm === 'vqe') {
    return (
      <div>
        <p>
          <strong>Final Energy:</strong> {result.result.final_energy.toFixed(4)}
        </p>
        <p>
          <strong>Iterations:</strong> {result.result.iterations}
        </p>
        <details>
          <summary>Optimal Parameters</summary>
          <pre>{JSON.stringify(result.result.optimal_params, null, 2)}</pre>
        </details>
        <canvas id="energy-chart" style={{ marginTop: '20px' }} />
      </div>
    );
  }

  if (algorithm === 'shor') {
    return (
      <div>
        <p>
          <strong>Periods Found:</strong>
        </p>
        <ul>
          {result.result.periods_found.map((p) => (
            <li key={p.base}>
              a={p.base}, r={p.period}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return <pre>{JSON.stringify(result, null, 2)}</pre>;
};

export default AlgorithmRunner;