# AI-Assisted Adaptive RF Up/Down Converter

[![Node.js](https://img.shields.io/badge/Backend-Node.js_Express-green.svg)](https://nodejs.org)
[![React](https://img.shields.io/badge/Frontend-React_Vite-blue.svg)](https://react.dev)
[![Socket.IO](https://img.shields.io/badge/Realtime-Socket.IO-black.svg)](https://socket.io)
[![Python](https://img.shields.io/badge/AI%2FDSP-Python_SciPy-yellow.svg)](https://python.org)

An engineering software platform for an **AI-Assisted Adaptive RF Up/Down Converter**. The system provides real-time SDR spectrum monitoring, DSP telemetry, AI modulation analysis, adaptive parameter control, and hardware calibration routines.

---

## Key Features

- **Real-Time RF Spectrum Analyzer**: Live high-resolution canvas spectral analyzer display (X-axis Frequency in MHz, Y-axis Power in dBm) with peak detection, noise floor line, and interference markers.
- **Provider Architecture**: Extensible `RFDataProvider` strategy (`SimulationRFProvider`, `GNURadioRFProvider`, `LimeSDRProvider`) allowing immediate operation in **Simulation Mode** without physical SDR hardware, while keeping hardware integration ready.
- **Adaptive Controls**: Dynamic gain slider (0–40 dB), center frequency tuner (1.2 GHz default), filter bandwidth selector (500 kHz – 5 MHz), and DSP feature toggles (AGC, Adaptive Filter, I/Q Correction, Freq Offset Sync).
- **AI Signal Analysis**: Live modulation classification (QPSK, 94.7% confidence), interference rating, parameter recommendations, and streaming activity logs.
- **Hardware Telemetry & Calibration**: Dynamic monitoring of temperature, current draw, power dissipation, RSSI, and automated 5-step calibration sequence.
- **Target Specifications Reference**: Engineering targets verification panel (±1 kHz freq accuracy, >50 dB image rejection, 15–25 dB conversion gain, <3% EVM, <10 ms AGC response).

---

## Project Structure

```text
RF Converter/
├── backend/                  # Node.js Express + Socket.IO Server
│   ├── controllers/          # REST API Controllers (RF, Control, AI, Calibration, System)
│   ├── providers/            # Abstract Data Providers (Simulation, GNU Radio, LimeSDR)
│   ├── routes/               # Express Router Definitions
│   ├── services/             # Telemetry Circular Buffer & Store
│   ├── simulation/           # RF Spectrum, Sensor, AI & Calibration Simulators
│   ├── websocket/            # Real-Time Socket.IO Handler
│   ├── package.json
│   └── server.js
│
├── frontend/                 # React.js + Vite + Tailwind CSS Dashboard
│   ├── src/
│   │   ├── components/       # SpectrumAnalyzer, RfParameters, AiAnalysis, Controls, etc.
│   │   ├── hooks/            # useRfData Custom Real-Time Hook
│   │   ├── services/         # REST API & Socket.IO Client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── ai-service/               # Python AI & DSP Signal Processing Blueprint
│   ├── dsp/                  # SciPy/NumPy FFT & I/Q Imbalance Routines
│   ├── models/               # Modulation Classifier Model
│   ├── analysis/             # Parameter Optimization Engine
│   ├── main.py
│   └── requirements.txt
│
├── docs/                     # Architecture Documentation
└── README.md
```

---

## Quick Setup & Local Launch

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- Python (v3.9+)

### 1. Launch Backend Server
```bash
cd backend
npm install
npm start
```
*Backend will start on `http://localhost:5000` in **Simulation Mode**.*

### 2. Launch Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```
*Frontend will launch on `http://localhost:5173` with real-time Socket.IO connection to backend.*

### 3. (Optional) Run Python AI Service Interface
```bash
cd ai-service
pip install -r requirements.txt
python main.py
```

---

## Demonstration Workflow

1. Start both **Backend** and **Frontend**.
2. Open `http://localhost:5173` in browser.
3. Observe live continuous **RF Spectrum Analyzer** streaming at ~8 Hz via Socket.IO.
4. Modify **Converter Gain** slider (0-40 dB) or **Center Frequency** -> notice immediate telemetry adaptation.
5. Click **START AUTO CALIBRATION** -> observe 5-step matrix progress, updated metrics, and completion status.
6. Review live streaming **AI Decisions & Event Log** for interference detection and filter adaptation notifications.
