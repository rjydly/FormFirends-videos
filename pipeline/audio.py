"""Neteja de la veu de Gemini TTS: l'esclat de soroll que sovint porta al final.

Mesurat en àudios reals: després de l'última paraula hi ha silenci i, als últims ~0,2 s, un soroll a volum
màxim (RMS entre -3 i -7 dBFS, clipejat). La veu no passa de -10 dBFS.
"""
import wave

import numpy as np

RATE_WINDOW = 0.6   # només es mira el final de l'àudio
LOUD_DB = -9.0      # RMS de 10 ms per sobre d'això...
LOUD_PEAK = 0.85    # ...i pic gairebé a fons = esclat, no veu
FADE = 0.03


def find_end_burst(x, rate):
    """Mostra on comença l'esclat final, o None si no n'hi ha."""
    hop = rate // 100
    for i in range(max(0, len(x) - int(RATE_WINDOW * rate)), len(x), hop):
        s = x[i:i + hop]
        if np.abs(s).max() > LOUD_PEAK and 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9) > LOUD_DB:
            return max(0, i - hop)
    return None


def trim_end_burst(wav_path):
    """Retalla l'esclat (amb un petit fade-out). Retorna els segons retallats (0.0 si no n'hi havia)."""
    with wave.open(str(wav_path), "rb") as w:
        rate = w.getframerate()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768
    cut = find_end_burst(x, rate)
    if cut is None:
        return 0.0
    y = x[:cut].copy()
    n = min(len(y), int(FADE * rate))
    y[len(y) - n:] *= np.linspace(1, 0, n)
    with wave.open(str(wav_path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
    return (len(x) - cut) / rate
