"""
Python AI/DSP Microservice Standalone Entry Point
Exposes REST endpoint via FastAPI (or fallback simple HTTP handler) for advanced signal analysis.
"""
from models.classifier import ModulationClassifier
from analysis.optimizer import optimize_rf_parameters
from dsp.signal_processing import compute_fft_psd, estimate_iq_imbalance

print("=======================================================")
print(" Python DSP/AI Service Interface Loaded")
print(" Ready for GNU Radio / LimeSDR I/Q Feature Extraction")
print("=======================================================")

def process_spectrum_frame(frame_data):
    classifier = ModulationClassifier()
    bins = frame_data.get('bins', [])
    gain = frame_data.get('gainDb', 18.5)
    rssi = frame_data.get('rssiDbm', -41.0)
    interf = frame_data.get('interferenceDetected', False)
    
    cls_res = classifier.classify(bins)
    opt_res = optimize_rf_parameters(gain, rssi, interf)
    
    return {
        'detectedSignal': cls_res['detectedSignal'],
        'confidenceScore': cls_res['confidenceScore'],
        'interferenceLevel': 'HIGH' if interf else 'LOW',
        'recommendedGainDb': opt_res['recommendedGainDb'],
        'recommendedFilter': opt_res['recommendedFilter'],
        'aiDecision': opt_res['aiDecision']
    }

if __name__ == '__main__':
    print("Python DSP/AI Service initialized.")
