# Architecture Documentation - AI-Assisted Adaptive RF Up/Down Converter

This document details the system design, software stack, provider abstraction, simulation layer, and physical hardware integration interface for the **AI-Assisted Adaptive RF Up/Down Converter**.

---

## Technical Stack & Flow Diagram

```text
               RF SIGNAL (1.2 GHz)
                       │
                       ▼
                ┌─────────────┐
                │   LimeSDR   │ (Hardware Mode)
                └──────┬──────┘
                       │ Complex I/Q Samples (10 MS/s)
                       ▼
                ┌─────────────┐
                │  GNU Radio  │ (DSP Flowgraph)
                └──────┬──────┘
                       │ ZMQ / gRPC Sockets
         ┌─────────────┴─────────────┐
         ▼                           ▼
  DSP Spectrum Bins          Python AI/DSP Service
  (FFT, Filtering, AGC)      (Classification, Feature Extraction)
         │                           │
         └─────────────┬─────────────┘
                       ▼
             Node.js Express Backend
             Provider Abstraction Layer
                       │
             ┌─────────┴─────────┐
             │ REST API          │ Socket.IO Stream
             ▼                   ▼
      React Dashboard      Operator Controls
```

---

## Component Breakdown

### 1. Backend (`backend/`)
- **Express + Socket.IO Server**: Exposes REST API endpoints (`/api/rf/*`, `/api/control/*`, `/api/calibration/*`, `/api/sensors`, `/api/logs`) and streams real-time DSP telemetry at ~8 Hz (`spectrum:update`, `rf:metrics`, `ai:update`, `sensor:update`).
- **Provider Abstraction (`providers/`)**:
  - `RFDataProvider.js`: Base abstract interface.
  - `SimulationRFProvider.js`: Generates synthetic I/Q spectrum PSD arrays, signal modulation features, noise floors, interference peaks, and thermal telemetry.
  - `GNURadioRFProvider.js` & `LimeSDRProvider.js`: Hardware abstraction wrappers for future connection to GNU Radio blocks or SoapySDR drivers.
- **Simulation Engine (`simulation/`)**: Synthesizes spectrum bins, noise floor drift (-72 dBm), QPSK signal lobes, interference spikes, and sensor metrics.

### 2. Frontend (`frontend/`)
- Built with React, Vite, and Tailwind CSS.
- **Spectrum Analyzer**: Canvas-rendered live power spectral density graph with peak marker detection, center frequency span overlay, and stream controls.
- **Adaptive Controls**: Controls gain (0-40 dB), frequency (1200 MHz default), filter bandwidth (0.5-5 MHz), DSP toggles (AGC, Adaptive Filter, IQ Correction, Freq Offset Sync), and auto calibration runner.
- **AI Analysis**: Signal detection card (QPSK, 94.7% confidence), interference alerts, parameter recommendations, and decision logs.

### 3. Python AI Microservice (`ai-service/`)
- SciPy and NumPy signal processing routines (`dsp/signal_processing.py`), modulation classification (`models/classifier.py`), and heuristic optimizer (`analysis/optimizer.py`).
