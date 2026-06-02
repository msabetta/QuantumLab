# 🔬 QuantumLab - Advanced Quantum Computing Simulation Platform

[![Python 3.10+](https://img.shields.io/badge/Python-3.10+-blue.svg)](https://www.python.org/)
[![React 18+](https://img.shields.io/badge/React-18+-61dafb.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688.svg)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A comprehensive quantum computing simulation platform featuring theoretical quantum algorithms, interactive visualizations, and a REST API for quantum computing operations.

## 🌟 Features

### Core Quantum Computing

- **Qubit State Management** - Full quantum state representation and manipulation
- **Quantum Gates** - Complete library of single and two-qubit gates
  - Pauli gates (X, Y, Z)
  - Rotations (RX, RY, RZ)
  - Hadamard, Phase, T gates
  - CNOT, SWAP, Controlled-Z gates
  
### Quantum Algorithms

1. **Deutsch Algorithm** - Function classification in constant time
2. **Grover's Algorithm** - Quantum search with quadratic speedup
3. **Quantum Phase Estimation** - Eigenvalue estimation
4. **Variational Quantum Eigensolver (VQE)** - Energy minimization
5. **Shor Period Finding** - Integer factorization subroutine

### Interactive Visualization

- **Bloch Sphere Viewer** - 3D visualization of single-qubit states
- **Gate Visualizer** - Matrix representation and gate properties
- **Algorithm Runner** - Execute algorithms with custom parameters
- **Real-time State Evolution** - Watch quantum operations in action

## 🏗️ Architecture

```code
QuantumLab/
├── backend/                 # Python backend
│   ├── core.py              # Core quantum algorithms
│   ├── api.py               # FastAPI application
│   └── __init__.py
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── styles/          # CSS styles
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── notebooks/               # Jupyter notebooks
├── docker-compose.yml       # Docker orchestration
├── Dockerfile.backend
├── Dockerfile.frontend
└── README.md
```

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
git clone https://github.com/your-repo/quantum-lab.git
cd quantum-lab

docker-compose up
```

Access the application at `http://localhost:3000`

### Option 2: Manual Setup

#### Backend Setup

```bash
# Navigate to project directory
cd QuantumLab

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -e ".[dev,jupyter]"

# Run API server
python -m uvicorn quantum_lab.api:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

```bash
# In another terminal
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Access the application at `http://localhost:3000`

## 📚 Documentation

### Core Concepts

#### Qubit States

A quantum bit (qubit) exists in a superposition of states |0⟩ and |1⟩:

```code
|ψ⟩ = α|0⟩ + β|1⟩
```

where α and β are complex amplitudes and |α|² + |β|² = 1.

#### Bloch Sphere

Single-qubit states are represented as points on the Bloch sphere with coordinates:

```code
x = 2Re(α*β)
y = 2Im(α*β)
z = |α|² - |β|²
```

#### Quantum Gates

Quantum gates are unitary matrices that transform qubit states:

```code
|ψ'⟩ = U|ψ⟩
```

### API Endpoints

#### Gates

- `GET /api/gates/single-qubit` - All single-qubit gates
- `GET /api/gates/two-qubit` - All two-qubit gates
- `POST /api/gates/rotation` - Custom rotations (RX, RY, RZ)

#### Algorithms

- `POST /api/algorithms/deutsch` - Deutsch algorithm
- `POST /api/algorithms/grover` - Grover search
- `POST /api/algorithms/qpe` - Quantum Phase Estimation
- `POST /api/algorithms/vqe` - Variational Quantum Eigensolver
- `POST /api/algorithms/shor` - Shor period finding


#### Bloch Sphere

- `POST /api/bloch/state-to-coords` - Convert state to Bloch coordinates
- `POST /api/bloch/coords-to-state` - Convert Bloch coordinates to state

#### System

- `GET /api/health` - Health check
- `GET /api/algorithms` - List all algorithms
- `GET /` - API information

### Example Usage

#### Run Deutsch Algorithm

```bash
curl -X POST http://localhost:8000/api/algorithms/deutsch \
  -H "Content-Type: application/json" \
  -d '{"oracle_type": "balanced"}'
```

#### Visualize Bloch State

```bash
curl -X POST http://localhost:8000/api/bloch/state-to-coords \
  -H "Content-Type: application/json" \
  -d '{
    "alpha_real": 0.707,
    "alpha_imag": 0,
    "beta_real": 0.707,
    "beta_imag": 0
  }'
```

## 🧮 Theoretical Background

### Deutsch Algorithm

Determines whether a function f: {0,1} → {0,1} is constant or balanced using only one function evaluation.

**Time Complexity:**

- Quantum: O(1)
- Classical: O(2)

### Grover's Algorithm

Searches unsorted databases with quadratic speedup.

**Time Complexity:**

- Quantum: O(√N)
- Classical: O(N)

### Quantum Phase Estimation

Estimates the eigenvalues of a unitary operator U with precision 2^(-n) using n qubits.

**Applications:**

- Shor's algorithm
- Variational Quantum Eigensolver
- Quantum simulation

### Variational Quantum Eigensolver (VQE)

A hybrid quantum-classical algorithm for finding ground state energies of Hamiltonians.

**Key Features:**

- Parameter shift rule for gradients
- Classical optimization loop
- Applications in quantum chemistry

## 📊 Jupyter Notebooks

Comprehensive tutorials available in the `notebooks/` directory:

1. `01_Quantum_Basics.ipynb` - Qubit states and operations
2. `02_Quantum_Gates.ipynb` - Gate operations and circuits
3. `03_Deutsch_Algorithm.ipynb` - Step-by-step Deutsch algorithm
4. `04_Grovers_Algorithm.ipynb` - Quantum search
5. `05_Advanced_Algorithms.ipynb` - QPE and VQE

## 🎨 UI Components

### Bloch Sphere Viewer

- 3D visualization of qubit states
- Interactive state manipulation
- Real-time probability calculations
- Preset quantum states

### Algorithm Runner

- Execute quantum algorithms with custom parameters
- Real-time result visualization
- Detailed performance metrics
- Export results

### Gate Visualizer

- Matrix representation of quantum gates
- Gate properties and characteristics
- Rotation controls for RX, RY, RZ gates
- Educational descriptions

## 🔧 Configuration

### Environment Variables

```bash
BACKEND_URL=http://localhost:8000
FRONTEND_PORT=3000
API_HOST=0.0.0.0
API_PORT=8000
```

### Python Dependencies
```bash
- qiskit >= 1.0.0
- numpy >= 1.24.0
- scipy >= 1.10.0
- fastapi >= 3.0.0
- pydantic >= 2.0.0
```

### Frontend Dependencies
```bash
- react >= 18.2.0
- react-dom >= 18.2.0
- three >= r157
```

## 📈 Performance

### Backend

- FastAPI for high-performance REST API
- NumPy/SciPy for quantum computations
- Efficient matrix operations
- Optimized algorithm implementations

### Frontend

- React 18 with hooks
- Three.js for 3D rendering
- Vite for fast development builds
- CSS Grid/Flexbox for responsive design

## 🧪 Testing

### Run Unit Tests

```bash
pytest quantum_lab/ -v --cov
```

### Run Integration Tests

```bash
pytest tests/integration/ -v
```

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋 Support

For questions and support:

- Open an issue on GitHub
- Check the documentation in `/docs`
- Review Jupyter notebooks in `/notebooks`

## 🎓 Educational Resources

### Quantum Computing Fundamentals

- [IBM Quantum Composer](https://quantum.ibm.com/)
- [Qiskit Textbook](https://qiskit.org/textbook/)
- [Quantum Computing Course](https://www.edx.org/course/quantum-computing-basics)

### Algorithms Deep Dive

- Deutsch, D. (1985) - "Quantum theory, the Church-Turing principle and the universal quantum computer"
- Grover, L. K. (1996) - "A fast quantum mechanical algorithm for database search"
- Shor, P. W. (1994) - "Algorithms for quantum computation: discrete logarithms and factoring"

## 🎯 Roadmap

- Qiskit integration
- Multi-qubit circuit builder
- Quantum error correction codes
- Advanced optimization algorithms
- Cloud deployment options
- Mobile application

---

**Made with ❤️ for quantum computing enthusiasts**


Last Updated: June 2026