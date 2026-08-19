"""
Adaptive Parameter Optimization Engine
Recommends gain adjustments, LPF/Notch filter cutoffs, and frequency correction offsets.
"""

def optimize_rf_parameters(current_gain: float, rssi: float, interference_active: bool):
    target_rssi = -42.0
    rssi_delta = target_rssi - rssi
    
    rec_gain = current_gain + 0.5 * rssi_delta
    rec_gain = max(0.0, min(40.0, rec_gain))
    
    if interference_active:
        filter_recommendation = 'Adaptive 2 MHz Notch Filter'
        action = 'Interference detected! Engaging notch filter cutoff.'
    else:
        filter_recommendation = '2 MHz LPF'
        action = 'Optimal signal parameters maintained.'

    return {
        'recommendedGainDb': round(rec_gain, 1),
        'recommendedFilter': filter_recommendation,
        'aiDecision': action
    }
