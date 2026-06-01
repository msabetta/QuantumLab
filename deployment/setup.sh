#!/bin/bash

# QuantumLab Setup Script
# Installation and configuration script for manual deployment

set -e

echo "🔬 QuantumLab - Quantum Computing Simulation Platform"
echo "=================================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Python version
echo -e "${YELLOW}Checking Python installation...${NC}"
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}Python 3 is required but not installed.${NC}"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
echo -e "${GREEN}✓ Python ${PYTHON_VERSION} found${NC}"

# Check Node.js version
echo ""
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js is required but not installed.${NC}"
    exit 1
fi

NODE_VERSION=$(node --version)
echo -e "${GREEN}✓ Node.js ${NODE_VERSION} found${NC}"

# Backend setup
echo ""
echo -e "${YELLOW}Setting up backend...${NC}"

# Create virtual environment
echo "Creating Python virtual environment..."
python3 -m venv venv
source venv/bin/activate

# Install Python dependencies
echo "Installing Python dependencies..."
pip install --upgrade pip setuptools wheel
pip install -e ".[dev,jupyter]"

echo -e "${GREEN}✓ Backend setup complete${NC}"

# Frontend setup
echo ""
echo -e "${YELLOW}Setting up frontend...${NC}"

cd frontend

# Install Node dependencies
echo "Installing Node.js dependencies..."
npm install

echo -e "${GREEN}✓ Frontend setup complete${NC}"

cd ..

# Summary
echo ""
echo "=================================================="
echo -e "${GREEN}✓ QuantumLab installation complete!${NC}"
echo "=================================================="
echo ""
echo -e "${YELLOW}To start the application:${NC}"
echo ""
echo "Terminal 1 (Backend):"
echo "  source venv/bin/activate"
echo "  python -m uvicorn quantum_lab.api:app --reload"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo -e "${YELLOW}Available commands:${NC}"
echo "  - pytest              : Run backend tests"
echo "  - npm run lint        : Run frontend linting"
echo "  - npm run build       : Build frontend for production"
echo ""
echo "📚 Documentation: See README.md for detailed information"
echo ""