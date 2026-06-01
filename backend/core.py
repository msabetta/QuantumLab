"""
QuantumLab: Core quantum computing algorithms and qubit operations
Implements theoretical quantum algorithms with numerical precision
"""

import numpy as np
from typing import Tuple, List, Dict, Optional
from dataclasses import dataclass
from enum import Enum
import cmath

@dataclass
class QubitState:
    """Rappresentazione dello stato quantistico di un qubit"""
    alpha: complex  # Ampiezza |0⟩
    beta: complex   # Ampiezza |1⟩
    
    def __post_init__(self):
        """Normalizza lo stato"""
        norm = np.sqrt(abs(self.alpha)**2 + abs(self.beta)**2)
        if norm > 1e-10:
            self.alpha /= norm
            self.beta /= norm
    
    def probability_0(self) -> float:
        """Probabilità di misurare |0⟩"""
        return abs(self.alpha)**2
    
    def probability_1(self) -> float:
        """Probabilità di misurare |1⟩"""
        return abs(self.beta)**2
    
    def to_vector(self) -> np.ndarray:
        return np.array([self.alpha, self.beta], dtype=complex)


class QuantumGates:
    """Implementazione dei gate quantistici fondamentali"""
    
    # Gate di Pauli
    @staticmethod
    def pauli_x() -> np.ndarray:
        """NOT gate (X gate)"""
        return np.array([
            [0, 1],
            [1, 0]
        ], dtype=complex)
    
    @staticmethod
    def pauli_y() -> np.ndarray:
        """Y Pauli gate"""
        return np.array([
            [0, -1j],
            [1j, 0]
        ], dtype=complex)
    
    @staticmethod
    def pauli_z() -> np.ndarray:
        """Z Pauli gate"""
        return np.array([
            [1, 0],
            [0, -1]
        ], dtype=complex)
    
    # Gate utili
    @staticmethod
    def hadamard() -> np.ndarray:
        """Hadamard gate - crea sovrapposizione"""
        return np.array([
            [1, 1],
            [1, -1]
        ], dtype=complex) / np.sqrt(2)
    
    @staticmethod
    def phase_gate(theta: float) -> np.ndarray:
        """Phase gate S(θ)"""
        return np.array([
            [1, 0],
            [0, np.exp(1j * theta)]
        ], dtype=complex)
    
    @staticmethod
    def t_gate() -> np.ndarray:
        """T gate (π/8 gate)"""
        return np.array([
            [1, 0],
            [0, np.exp(1j * np.pi / 4)]
        ], dtype=complex)
    
    @staticmethod
    def rabi_rotation(theta: float, phi: float = 0) -> np.ndarray:
        """Rabi rotation - rotazione arbitraria sulla Bloch sphere"""
        return np.array([
            [np.cos(theta/2), -1j*np.exp(-1j*phi)*np.sin(theta/2)],
            [-1j*np.exp(1j*phi)*np.sin(theta/2), np.cos(theta/2)]
        ], dtype=complex)
    
    @staticmethod
    def rx(theta: float) -> np.ndarray:
        """Rotazione attorno all'asse X"""
        return np.array([
            [np.cos(theta/2), -1j*np.sin(theta/2)],
            [-1j*np.sin(theta/2), np.cos(theta/2)]
        ], dtype=complex)
    
    @staticmethod
    def ry(theta: float) -> np.ndarray:
        """Rotazione attorno all'asse Y"""
        return np.array([
            [np.cos(theta/2), -np.sin(theta/2)],
            [np.sin(theta/2), np.cos(theta/2)]
        ], dtype=complex)
    
    @staticmethod
    def rz(theta: float) -> np.ndarray:
        """Rotazione attorno all'asse Z"""
        return np.array([
            [np.exp(-1j*theta/2), 0],
            [0, np.exp(1j*theta/2)]
        ], dtype=complex)


class TwoQubitGates:
    """Gate a due qubit"""
    
    @staticmethod
    def cnot() -> np.ndarray:
        """Controlled-NOT gate (CNOT)"""
        return np.array([
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 0, 1],
            [0, 0, 1, 0]
        ], dtype=complex)
    
    @staticmethod
    def swap() -> np.ndarray:
        """SWAP gate"""
        return np.array([
            [1, 0, 0, 0],
            [0, 0, 1, 0],
            [0, 1, 0, 0],
            [0, 0, 0, 1]
        ], dtype=complex)
    
    @staticmethod
    def controlled_z() -> np.ndarray:
        """Controlled-Z gate"""
        return np.array([
            [1, 0, 0, 0],
            [0, 1, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, -1]
        ], dtype=complex)
    
    @staticmethod
    def ising_coupling(theta: float) -> np.ndarray:
        """Ising interaction coupling"""
        return np.array([
            [1, 0, 0, 0],
            [0, np.exp(-1j*theta), 0, 0],
            [0, 0, np.exp(-1j*theta), 0],
            [0, 0, 0, 1]
        ], dtype=complex)


class QuantumAlgorithms:
    """Implementazione di algoritmi quantistici teorici"""
    
    @staticmethod
    def deutsch_algorithm(oracle_type: str = 'balanced') -> Dict:
        """
        Algoritmo di Deutsch - Determina se una funzione è costante o bilanciata
        """
        h = QuantumGates.hadamard()
        x = QuantumGates.pauli_x()
        
        # Stato iniziale |0⟩|1⟩
        psi = np.kron(np.array([1, 0]), np.array([0, 1]))
        
        # Applicare Hadamard su entrambi i qubit
        H2 = np.kron(h, h)
        psi = H2 @ psi
        
        # Applicare oracle
        if oracle_type == 'balanced':
            # CNOT (funzione bilanciata)
            cnot = TwoQubitGates.cnot()
            psi = cnot @ psi
        # Se 'constant', l'identità non fa nulla
        
        # Hadamard finale sul primo qubit
        H_first = np.kron(h, np.eye(2))
        psi = H_first @ psi
        
        # Misura
        prob_0 = abs(psi[0])**2
        prob_1 = abs(psi[2])**2
        
        return {
            'type': 'constant' if prob_0 > 0.5 else 'balanced',
            'probability_0': float(prob_0),
            'probability_1': float(prob_1)
        }
    
    @staticmethod
    def grover_iteration(target_index: int, num_qubits: int) -> Dict:
        """
        Algoritmo di Grover - Ricerca quantistica
        """
        dim = 2 ** num_qubits
        
        # Stato di sovrapposizione uniforme
        psi = np.ones(dim) / np.sqrt(dim)
        
        # Numero di iterazioni ottimali
        iterations = int(np.pi / 4 * np.sqrt(dim))
        
        for _ in range(iterations):
            # Oracle: marca il target con una fase
            oracle = np.eye(dim, dtype=complex)
            oracle[target_index, target_index] = -1
            psi = oracle @ psi
            
            # Diffusione
            diffusion = 2 * np.outer(psi, psi.conj()) - np.eye(dim)
            psi = diffusion @ psi
        
        # Probabilità
        probabilities = np.abs(psi)**2
        best_match = np.argmax(probabilities)
        
        return {
                'best_match': int(best_match),
                'probability': float(probabilities[best_match]),
                'iterations': int(iterations),
                'probabilities_all': [float(p) for p in probabilities.tolist()]
            }  
    
    @staticmethod
    def quantum_phase_estimation(eigenvalue_phase: float, num_qubits: int) -> Dict:
        """
        Quantum Phase Estimation - Stima la fase di un autovalore
        """
        # Simula l'accumulazione di fase
        accumulated_phase = 0
        measurements = []
        
        for t in range(num_qubits):
            # Controlled unitary con potenza 2^t
            phase_accumulated = (2**t) * eigenvalue_phase
            prob_1 = np.sin(phase_accumulated/2)**2
            
            # Misurazione
            measurement = 1 if np.random.random() < prob_1 else 0
            measurements.append(measurement)
            accumulated_phase += measurement * 2**(-(t+1))
        
        return {
            'estimated_phase': float(accumulated_phase),
            'true_phase': float(eigenvalue_phase % (2*np.pi)),
            'binary_representation': measurements,
            'error': float(abs(accumulated_phase - eigenvalue_phase % (2*np.pi)))
        }
    
    @staticmethod
    def variational_quantum_eigensolver(
        initial_params: List[float],
        learning_rate: float = 0.01,
        iterations: int = 100
    ) -> Dict:
        """VQE - Trova l'autovalore minimo di un Hamiltoniano"""
        params = np.array(initial_params, dtype=float)
        energy_history = []
        
        for iteration in range(iterations):
            # Calcola energia con parametri attuali
            energy = np.sum(np.sin(params)**2 + np.cos(params)**2 * np.sin(params))
            energy_history.append(energy)
            
            # Calcola gradienti (parameter shift rule)
            shift = 0.001
            gradients = np.zeros_like(params)
            for i in range(len(params)):
                params_plus = params.copy()
                params_minus = params.copy()
                params_plus[i] += shift
                params_minus[i] -= shift
                
                energy_plus = np.sum(np.sin(params_plus)**2)
                energy_minus = np.sum(np.sin(params_minus)**2)
                gradients[i] = (energy_plus - energy_minus) / (2 * shift)
            
            # Update parametri
            params -= learning_rate * gradients
        
        return {
            'optimal_params': params.tolist(),
            'final_energy': energy_history[-1],
            'energy_history': energy_history,
            'iterations': iterations
        }
    
    @staticmethod
    def shor_period_finding(n: int, num_qubits: int) -> Dict:
        """
        Periodo finding per l'algoritmo di Shor
        Simula la ricerca del periodo di a^x mod n
        """
        # Simula QFT classica per trovare il periodo
        periods = []
        
        for a in range(2, min(n, 10)):
            if np.gcd(a, n) != 1:
                continue
            
            # Trova il periodo r tale che a^r ≡ 1 (mod n)
            r = 1
            result = a % n
            while result != 1 and r < n:
                result = (result * a) % n
                r += 1
            
            if r < n:
                periods.append({'base': a, 'period': r})
        
        return {
            'periods_found': periods,
            'factors': None  # In un vero algoritmo di Shor, da qui ricava i fattori
        }


class BlochSphere:
    """Rappresentazione e manipolazione della Bloch sphere"""
    
    @staticmethod
    def qubit_to_bloch_coords(state: QubitState) -> Tuple[float, float, float]:
        """Converte uno stato quantico in coordinate Bloch (x, y, z)"""
        alpha = state.alpha
        beta = state.beta
        
        # Calcola i valori di aspettazione
        x = 2 * np.real(alpha.conjugate() * beta)
        y = 2 * np.imag(alpha.conjugate() * beta)
        z = abs(alpha)**2 - abs(beta)**2
        
        return float(np.real(x)), float(np.real(y)), float(z)
    
    @staticmethod
    def bloch_coords_to_qubit(x: float, y: float, z: float) -> QubitState:
        """Converte coordinate Bloch in uno stato quantico"""
        # Normalizza
        norm = np.sqrt(x**2 + y**2 + z**2)
        if norm > 0:
            x, y, z = x/norm, y/norm, z/norm
        
        theta = np.arccos(z)
        phi = np.arctan2(y, x)
        
        alpha = np.cos(theta/2)
        beta = np.exp(1j * phi) * np.sin(theta/2)
        
        return QubitState(alpha, beta)