"""Перевірка вимови (Whisper). Читає JSON-рядки зі stdin, відповідає в stdout."""
import base64, json, os, sys
import numpy as np
os.environ["HF_HUB_OFFLINE"] = "1"
from pathlib import Path
import ctranslate2
from faster_whisper import WhisperModel
from faster_whisper.audio import pad_or_trim

M = Path(__file__).parent / "models"
ears = WhisperModel(str(M / "whisper-base.en"), device="cpu", compute_type="int8", cpu_threads=4)

def features(pcm):
    a = np.frombuffer(pcm, dtype="<i2").astype(np.float32) / 32768
    peak = float(np.abs(a).max()) if len(a) >= 1600 else 0
    if peak < 0.01: return None
    f = pad_or_trim(ears.feature_extractor(a[:16000 * 10] * (0.7 / peak)))
    return ears.encode(f)

def score(pcm, texts):
    """Наскільки звук схожий на кожен із текстів (логарифм імовірності)."""
    enc = features(pcm)
    if enc is None: return None
    tok = ears.hf_tokenizer
    ids = [tok.encode(" " + t[0].upper() + t[1:] + ".", add_special_tokens=False).ids for t in texts]
    e = np.repeat(np.array(enc), len(ids), axis=0)
    res = ears.model.align(ctranslate2.StorageView.from_array(np.ascontiguousarray(e)), [ears.hf_tokenizer.token_to_id("<|startoftranscript|>")], ids, 3000)
    return [float(np.log(np.maximum(r.text_token_probs, 1e-9)).sum()) for r in res]

PRIORS = Path(__file__).parent / "priors.json"
prior = json.loads(PRIORS.read_text()) if PRIORS.exists() else {}
def learn(words):
    """Звичка моделі до кожного слова: оцінка на шумі. Її віднімаємо, щоб часті слова не мали переваги."""
    words = [w for w in words if w not in prior]
    noise = np.random.default_rng(0).normal(0, 400, 16000).astype("<i2").tobytes()
    for i in range(0, len(words), 20): prior.update(zip(words[i:i + 20], score(noise, words[i:i + 20])))

def hear(pcm, good, rivals):
    learn(good + rivals)
    raw = score(pcm, good + rivals)
    if raw is None: return {"silent": True}
    s = {w: x - 0.7 * prior[w] for w, x in zip(good + rivals, raw)}
    best = max(rivals, key=s.get); gap = max(s[w] for w in good) - s[best]
    other = max(raw) < -11.5  # не схоже на жодне зі слів
    if max(raw[:len(good)]) < -11.5: gap = min(gap, -9)
    return {"ok": gap >= -1, "other": other, "best": best, "gap": round(gap, 2), "raw": round(max(raw[:len(good)]), 2)}

def main():
    out = os.fdopen(os.dup(1), "w"); os.dup2(2, 1)  # бібліотеки не зіпсують протокол
    print(json.dumps({"ready": True}), file=out, flush=True)
    for line in sys.stdin:
        q = json.loads(line); r = {"id": q["id"]}
        try:
            r.update(hear(base64.b64decode(q["audio"]), q["good"], q["rivals"]))
        except Exception as e: r["error"] = f"{type(e).__name__}: {e}"
        print(json.dumps(r), file=out, flush=True)

if __name__ == "__main__": main()
