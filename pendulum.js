const canvas = document.getElementById('pendulumCanvas');
const ctx = canvas.getContext('2d');

// DOM Elements
const lengthSlider = document.getElementById('length');
const angleSlider = document.getElementById('angle');
const speedSlider = document.getElementById('speed');
const lengthValue = document.getElementById('length-value');
const angleValue = document.getElementById('angle-value');
const speedValue = document.getElementById('speed-value');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const keFill = document.getElementById('kinetic-fill');
const peFill = document.getElementById('potential-fill');
const totalFill = document.getElementById('total-fill');
const keValue = document.getElementById('kinetic-value');
const peValue = document.getElementById('potential-value');
const totalValue = document.getElementById('total-value');

// Physics Constants
const GRAVITY = 9.8; // m/s²
const SCALE = 100; // pixels per meter
const BOB_RADIUS = 20;
const BASE_DT = 0.016; // ~60fps

// Simulation State
let length = parseFloat(lengthSlider.value);
let angle = parseFloat(angleSlider.value) * Math.PI / 180;
let speedFactor = parseFloat(speedSlider.value);
let angularVelocity = 0;
let isRunning = false;
let animationId = null;
let maxEnergy = 0;

// Configuration
const DAMPING = 0.99995; // Very slight damping for long swings
const INITIAL_PUSH = -0.03; // Small initial velocity

// Initialize
reset();

// Event Listeners
lengthSlider.addEventListener('input', () => {
  length = parseFloat(lengthSlider.value);
  lengthValue.textContent = length.toFixed(1);
  reset();
});

angleSlider.addEventListener('input', () => {
  angle = parseFloat(angleSlider.value) * Math.PI / 180;
  angleValue.textContent = angleSlider.value;
  reset();
});

speedSlider.addEventListener('input', () => {
  speedFactor = parseFloat(speedSlider.value);
  speedValue.textContent = speedFactor.toFixed(1) + "x";
});

startBtn.addEventListener('click', startSimulation);
pauseBtn.addEventListener('click', pauseSimulation);
resetBtn.addEventListener('click', reset);

function startSimulation() {
  if (!isRunning) {
    isRunning = true;
    animate();
  }
}

function pauseSimulation() {
  isRunning = false;
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}

function reset() {
  pauseSimulation();
  
  length = parseFloat(lengthSlider.value);
  angle = parseFloat(angleSlider.value) * Math.PI / 180;
  angularVelocity = INITIAL_PUSH;
  
  // Calculate max potential energy at starting position
  const initialHeight = length * (1 - Math.cos(angle));
  maxEnergy = GRAVITY * initialHeight; // Using 1kg mass for simplicity
  
  draw();
  updateEnergyDisplay();
}

function animate() {
  if (!isRunning) return;

  const dt = BASE_DT * speedFactor;
  
  // Physics calculations
  const angularAcceleration = (-GRAVITY / length) * Math.sin(angle);
  angularVelocity += angularAcceleration * dt;
  angularVelocity *= DAMPING; // Apply minimal damping
  angle += angularVelocity * dt;
  
  draw();
  updateEnergyDisplay();
  
  animationId = requestAnimationFrame(animate);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  const pivotX = canvas.width / 2;
  const pivotY = 100;
  const bobX = pivotX + length * SCALE * Math.sin(angle);
  const bobY = pivotY + length * SCALE * Math.cos(angle);
  
  // Draw string
  ctx.beginPath();
  ctx.moveTo(pivotX, pivotY);
  ctx.lineTo(bobX, bobY);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 3;
  ctx.stroke();
  
  // Draw pivot
  ctx.beginPath();
  ctx.arc(pivotX, pivotY, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#000';
  ctx.fill();
  
  // Draw bob
  ctx.beginPath();
  ctx.arc(bobX, bobY, BOB_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = '#007acc';
  ctx.fill();
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // Draw height indicator when not at bottom
  if (Math.abs(angle) > 0.1) {
    ctx.beginPath();
    ctx.moveTo(bobX, bobY);
    ctx.lineTo(bobX, pivotY);
    ctx.strokeStyle = 'rgba(231, 76, 60, 0.5)';
    ctx.setLineDash([5, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  
  // Draw energy info
  ctx.fillStyle = '#000';
  ctx.font = '16px Arial';
  ctx.fillText(`Angle: ${(angle * 180/Math.PI).toFixed(1)}°`, 20, 30);
}

function updateEnergyDisplay() {
  const height = length * (1 - Math.cos(angle));
  const potentialEnergy = GRAVITY * height;
  const kineticEnergy = 0.5 * Math.pow(length * angularVelocity, 2);
  const totalEnergy = potentialEnergy + kineticEnergy;
  
  // Update bars (scaled to max initial energy)
  const scaleFactor = maxEnergy > 0 ? 100 / maxEnergy : 1;
  peFill.style.height = `${potentialEnergy * scaleFactor}%`;
  keFill.style.height = `${kineticEnergy * scaleFactor}%`;
  totalFill.style.height = `${totalEnergy * scaleFactor}%`;
  
  // Update numeric values
  peValue.textContent = `${potentialEnergy.toFixed(2)} J`;
  keValue.textContent = `${kineticEnergy.toFixed(2)} J`;
  totalValue.textContent = `${totalEnergy.toFixed(2)} J`;
}