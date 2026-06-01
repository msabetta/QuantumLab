import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import '../styles/BlochSphere.css';

const BlochSphereViewer = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const [state, setState] = useState({
    alpha_real: 1,
    alpha_imag: 0,
    beta_real: 0,
    beta_imag: 0,
  });
  const [blochCoords, setBlochCoords] = useState({ x: 0, y: 0, z: 1 });
  const [selectedPreset, setSelectedPreset] = useState('ground');

  // Three.js setup
  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 800 / 600, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(800, 600);
    containerRef.current.appendChild(renderer.domElement);
    sceneRef.current = scene;

    camera.position.z = 3;

    // Bloch sphere (semi-transparent)
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshPhongMaterial({
      color: 0x0066cc,
      transparent: true,
      opacity: 0.2,
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Axes
    const axesHelper = new THREE.AxesHelper(1.5);
    scene.add(axesHelper);

    // Lighting
    const light = new THREE.DirectionalLight(0xffffff, 0.8);
    light.position.set(5, 5, 5);
    scene.add(light);

    // State vector (arrow)
    const stateArrow = new THREE.ArrowHelper(
      new THREE.Vector3(blochCoords.x, blochCoords.y, blochCoords.z).normalize(),
      new THREE.Vector3(0, 0, 0),
      blochCoords.x ** 2 + blochCoords.y ** 2 + blochCoords.z ** 2 > 0 ? 1 : 0,
      0xff3333
    );
    scene.add(stateArrow);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      sphere.rotation.x += 0.001;
      renderer.render(scene, camera);
    };
    animate();

    return () => renderer.dispose();
  }, [blochCoords]);

  // State to Bloch coordinates
  const handleStateChange = async (field, value) => {
    const newState = { ...state, [field]: parseFloat(value) };
    setState(newState);

    try {
      const response = await fetch('http://localhost:8000/api/bloch/state-to-coords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newState),
      });
      const data = await response.json();
      setBlochCoords(data.bloch_coordinates);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Preset states
  const presets = {
    ground: { alpha_real: 1, alpha_imag: 0, beta_real: 0, beta_imag: 0 },
    excited: { alpha_real: 0, alpha_imag: 0, beta_real: 1, beta_imag: 0 },
    superposition: {
      alpha_real: 1 / Math.sqrt(2),
      alpha_imag: 0,
      beta_real: 1 / Math.sqrt(2),
      beta_imag: 0,
    },
    minus: {
      alpha_real: 1 / Math.sqrt(2),
      alpha_imag: 0,
      beta_real: -1 / Math.sqrt(2),
      beta_imag: 0,
    },
  };

  const applyPreset = (presetName) => {
    setSelectedPreset(presetName);
    setState(presets[presetName]);
  };

  return (
    <section className="bloch-section">
      <h2>Bloch Sphere Visualization</h2>
      
      <div className="bloch-container">
        <div ref={containerRef} className="bloch-viewer" />
        
        <div className="bloch-controls">
          <div className="control-group">
            <h3>Qubit State</h3>
            
            <label>
              α Real:
              <input
                type="number"
                step="0.1"
                value={state.alpha_real}
                onChange={(e) => handleStateChange('alpha_real', e.target.value)}
              />
            </label>

            <label>
              α Imag:
              <input
                type="number"
                step="0.1"
                value={state.alpha_imag}
                onChange={(e) => handleStateChange('alpha_imag', e.target.value)}
              />
            </label>

            <label>
              β Real:
              <input
                type="number"
                step="0.1"
                value={state.beta_real}
                onChange={(e) => handleStateChange('beta_real', e.target.value)}
              />
            </label>

            <label>
              β Imag:
              <input
                type="number"
                step="0.1"
                value={state.beta_imag}
                onChange={(e) => handleStateChange('beta_imag', e.target.value)}
              />
            </label>
          </div>

          <div className="control-group">
            <h3>Presets</h3>
            {Object.keys(presets).map((preset) => (
              <button
                key={preset}
                className={`preset-btn ${selectedPreset === preset ? 'active' : ''}`}
                onClick={() => applyPreset(preset)}
              >
                {preset.charAt(0).toUpperCase() + preset.slice(1)}
              </button>
            ))}
          </div>

          <div className="control-group">
            <h3>Bloch Coordinates</h3>
            <p>x: {blochCoords.x.toFixed(3)}</p>
            <p>y: {blochCoords.y.toFixed(3)}</p>
            <p>z: {blochCoords.z.toFixed(3)}</p>
            
            <div className="probabilities">
              <h4>Measurement Probabilities</h4>
              <p>P(0): {((1 + blochCoords.z) / 2).toFixed(3)}</p>
              <p>P(1): {((1 - blochCoords.z) / 2).toFixed(3)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlochSphereViewer;