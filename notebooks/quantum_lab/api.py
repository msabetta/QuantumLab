"""
FastAPI Backend - Quantum Computing REST API
"""
# pyrefly: ignore [missing-import]
from fastapi import FastAPI, HTTPException
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
# pyrefly: ignore [missing-import]
from pydantic import BaseModel, Field
from typing import List, Optional
import numpy as np

def _gate_to_json(matrix: np.ndarray):
    """Convert a numpy matrix (possibly containing complex numbers) to a JSON‑serializable structure.
    Complex numbers are represented as dicts with ``real`` and ``imag`` keys.
    """
    arr = np.array(matrix)
    if np.iscomplexobj(arr):
        return [[{"real": float(c.real), "imag": float(c.imag)} for c in row] for row in arr.tolist()]
    return arr.tolist()


from .core import (
    QubitState, QuantumGates, TwoQubitGates, 
    QuantumAlgorithms, BlochSphere
)

# ============ Request/Response Models ============

class QubitStateDTO(BaseModel):
    alpha_real: float
    alpha_imag: float
    beta_real: float
    beta_imag: float

class AlgorithmRequest(BaseModel):
    name: str
    parameters: dict = Field(default_factory=dict)

class DeutschRequest(BaseModel):
    oracle_type: str = "balanced"  # 'balanced' or 'constant'

class GroverRequest(BaseModel):
    target_index: int
    num_qubits: int = 3

class QPERequest(BaseModel):
    eigenvalue_phase: float = Field(gt=0, lt=2*np.pi)
    num_qubits: int = 3

class VQERequest(BaseModel):
    initial_params: List[float]
    learning_rate: float = 0.01
    iterations: int = 100

class BlochRequest(BaseModel):
    x: float
    y: float
    z: float

# ============ FastAPI App ============

app = FastAPI(
    title="QuantumLab API",
    description="Comprehensive Quantum Computing Simulation Platform",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============ Root Endpoint ============

@app.get("/")
async def root():
    return {
        "name": "QuantumLab",
        "version": "1.0.0",
        "description": "Advanced Quantum Computing Simulation Engine",
        "endpoints": [
            "/api/gates",
            "/api/algorithms",
            "/api/bloch",
            "/api/simulate",
            "/docs"
        ]
    }

# ============ Gate Endpoints ============

@app.get("/api/gates/single-qubit")
async def get_single_qubit_gates():
    """Ottieni tutti i gate a singolo qubit"""
    gates = {
        "pauli_x": _gate_to_json(QuantumGates.pauli_x()),
        "pauli_y": _gate_to_json(QuantumGates.pauli_y()),
        "pauli_z": _gate_to_json(QuantumGates.pauli_z()),
        "hadamard": _gate_to_json(QuantumGates.hadamard()),
        "phase_gate": _gate_to_json(QuantumGates.phase_gate(np.pi/4)),
        "t_gate": _gate_to_json(QuantumGates.t_gate()),
    }
    return gates

@app.get("/api/gates/two-qubit")
async def get_two_qubit_gates():
    """Ottieni tutti i gate a due qubit"""
    gates = {
        "cnot": _gate_to_json(TwoQubitGates.cnot()),
        "swap": _gate_to_json(TwoQubitGates.swap()),
        "controlled_z": _gate_to_json(TwoQubitGates.controlled_z()),
        "ising_coupling": _gate_to_json(TwoQubitGates.ising_coupling(np.pi/4)),
    }
    return gates

@app.post("/api/gates/rotation")
async def apply_rotation(rx_angle: float = 0, ry_angle: float = 0, rz_angle: float = 0):
    return {
        "rx": _gate_to_json(QuantumGates.rx(rx_angle)),
        "ry": _gate_to_json(QuantumGates.ry(ry_angle)),
        "rz": _gate_to_json(QuantumGates.rz(rz_angle)),
    }

# ============ Algorithm Endpoints ============

@app.post("/api/algorithms/deutsch")
async def deutsch(request: DeutschRequest):
    """Algoritmo di Deutsch"""
    try:
        result = QuantumAlgorithms.deutsch_algorithm(request.oracle_type)
        return {
            "algorithm": "Deutsch",
            "result": result,
            "description": "Determina se una funzione è costante o bilanciata"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/algorithms/grover")
async def grover(request: GroverRequest):
    """Algoritmo di Grover"""
    try:
        result = QuantumAlgorithms.grover_iteration(
            request.target_index, 
            request.num_qubits
        )
        return {
            "algorithm": "Grover Search",
            "result": result,
            "description": "Ricerca quantistica nei database non strutturati"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/algorithms/qpe")
async def qpe(request: QPERequest):
    """Quantum Phase Estimation"""
    try:
        result = QuantumAlgorithms.quantum_phase_estimation(
            request.eigenvalue_phase,
            request.num_qubits
        )
        return {
            "algorithm": "Quantum Phase Estimation",
            "result": result,
            "description": "Stima la fase di un autovalore"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/algorithms/vqe")
async def vqe(request: VQERequest):
    """Variational Quantum Eigensolver"""
    try:
        result = QuantumAlgorithms.variational_quantum_eigensolver(
            request.initial_params,
            request.learning_rate,
            request.iterations
        )
        return {
            "algorithm": "Variational Quantum Eigensolver",
            "result": result,
            "description": "Trova l'autovalore minimo di un Hamiltoniano"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/algorithms/shor")
async def shor(n: int = 15, num_qubits: int = 8):
    """Algoritmo di Shor - Period Finding"""
    try:
        result = QuantumAlgorithms.shor_period_finding(n, num_qubits)
        return {
            "algorithm": "Shor Period Finding",
            "result": result,
            "description": "Trova il periodo per la fattorizzazione"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# ============ Bloch Sphere Endpoints ============

@app.post("/api/bloch/state-to-coords")
async def state_to_coords(state: QubitStateDTO):
    """Converti uno stato quantico in coordinate Bloch"""
    try:
        qubit_state = QubitState(
            complex(state.alpha_real, state.alpha_imag),
            complex(state.beta_real, state.beta_imag)
        )
        x, y, z = BlochSphere.qubit_to_bloch_coords(qubit_state)
        return {
            "bloch_coordinates": {
                "x": x,
                "y": y,
                "z": z
            },
            "spherical": {
                "theta": float(np.arccos(z)),
                "phi": float(np.arctan2(y, x))
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/bloch/coords-to-state")
async def coords_to_state(request: BlochRequest):
    """Converti coordinate Bloch in uno stato quantico"""
    try:
        qubit_state = BlochSphere.bloch_coords_to_qubit(
            request.x, request.y, request.z
        )
        return {
            "alpha": {
                "real": float(np.real(qubit_state.alpha)),
                "imag": float(np.imag(qubit_state.alpha))
            },
            "beta": {
                "real": float(np.real(qubit_state.beta)),
                "imag": float(np.imag(qubit_state.beta))
            },
            "probabilities": {
                "p0": qubit_state.probability_0(),
                "p1": qubit_state.probability_1()
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# ============ Info Endpoints ============

@app.get("/api/algorithms")
async def list_algorithms():
    """Lista tutti gli algoritmi disponibili"""
    return {
        "algorithms": [
            {
                "name": "Deutsch",
                "endpoint": "/api/algorithms/deutsch",
                "description": "Determina se una funzione è costante o bilanciata",
                "parameters": {"oracle_type": "string"}
            },
            {
                "name": "Grover",
                "endpoint": "/api/algorithms/grover",
                "description": "Ricerca quantistica nei database non strutturati",
                "parameters": {"target_index": "int", "num_qubits": "int"}
            },
            {
                "name": "Quantum Phase Estimation",
                "endpoint": "/api/algorithms/qpe",
                "description": "Stima la fase di un autovalore",
                "parameters": {"eigenvalue_phase": "float", "num_qubits": "int"}
            },
            {
                "name": "Variational Quantum Eigensolver",
                "endpoint": "/api/algorithms/vqe",
                "description": "Trova l'autovalore minimo di un Hamiltoniano",
                "parameters": {
                    "initial_params": "List[float]",
                    "learning_rate": "float",
                    "iterations": "int"
                }
            },
            {
                "name": "Shor Period Finding",
                "endpoint": "/api/algorithms/shor",
                "description": "Trova il periodo per la fattorizzazione",
                "parameters": {"n": "int", "num_qubits": "int"}
            }
        ]
    }

@app.get("/api/health")
async def health():
    """Health check"""
    return {
        "status": "healthy",
        "service": "QuantumLab API",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)