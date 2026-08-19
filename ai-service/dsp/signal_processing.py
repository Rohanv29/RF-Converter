"""
DSP Signal Processing Engine
Provides FFT calculation, spectral power estimation, and I/Q imbalance correction functions.
"""
import numpy as np

def compute_fft_psd(iq_data: np.ndarray, sample_rate: float = 10e6):
    """
    Computes Power Spectral Density (PSD) from complex I/Q samples.
    """
    fft_vals = np.fft.fftshift(np.fft.fft(iq_data))
    psd_db = 10 * np.log10(np.abs(fft_vals)**2 + 1e-12)
    freqs = np.fft.fftshift(np.fft.fftfreq(len(iq_data), d=1.0/sample_rate))
    return freqs, psd_db

def estimate_iq_imbalance(i_samples: np.ndarray, q_samples: np.ndarray):
    """
    Estimates amplitude imbalance (%) and phase error (deg) between I and Q channels.
    """
    amp_i = np.std(i_samples)
    amp_q = np.std(q_samples)
    amp_imbalance = abs(amp_i - amp_q) / ((amp_i + amp_q) / 2.0 + 1e-9) * 100.0
    
    correlation = np.mean(i_samples * q_samples)
    phase_error = np.arcsin(np.clip(correlation / (amp_i * amp_q + 1e-9), -1.0, 1.0)) * (180.0 / np.pi)
    
    return float(amp_imbalance), float(phase_error)
