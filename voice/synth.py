"""Озвучує список [[назва, текст], ...] зі stdin у wav-файли в заданій теці."""
import json, sys, wave
from pathlib import Path
from piper import PiperVoice, SynthesisConfig
voice = PiperVoice.load(str(Path(__file__).parent / "models/en_GB-cori-medium.onnx"))
cfg = SynthesisConfig(length_scale=1 / 0.85, noise_scale=0.4, noise_w_scale=0.4)
for name, text in json.load(sys.stdin):
    with wave.open(str(Path(sys.argv[1]) / f"{name}.wav"), "wb") as w: voice.synthesize_wav(text, w, syn_config=cfg)
