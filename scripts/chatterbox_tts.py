"""
Chatterbox TTS (Resemble AI, MIT) for the course narration: one wav per line.

  ~/.cache/chatterbox-env/bin/python scripts/chatterbox_tts.py LINES.json OUT_DIR [--ref voice.wav]
      [--model turbo|original] [--exaggeration 0.5] [--cfg 0.5] [--seed 7]   (the last two: original only)

LINES.json: [{"id": "p1", "text": "..."}, ...]  → OUT_DIR/p1.wav, ...  (a line may name its own "out" path)
--ref is a clean 10–30 s recording of the voice to clone (without it: Chatterbox's built-in voice).
A fixed seed makes a line come out the same on every run, which the timeline needs.
Note: every clip carries Resemble's inaudible PerTh watermark.
"""
import argparse, json, os, sys
import torch, torchaudio as ta

ap = argparse.ArgumentParser()
ap.add_argument("lines"); ap.add_argument("out")
ap.add_argument("--ref"); ap.add_argument("--exaggeration", type=float, default=0.5)
ap.add_argument("--cfg", type=float, default=0.5); ap.add_argument("--seed", type=int, default=7)
ap.add_argument("--model", choices=["turbo", "original"], default="turbo")
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
dev = "cuda" if torch.cuda.is_available() else "cpu"
print("device:", dev, file=sys.stderr)
if a.model == "turbo":
    # Turbo: the variant that kept the author's accent. It needs a reference recording.
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    try:
        model = ChatterboxTurboTTS.from_pretrained(device=dev)
    except Exception:  # its loader asks for a Hugging Face login; the files are public
        from huggingface_hub import snapshot_download
        d = snapshot_download("ResembleAI/chatterbox-turbo", token=False, allow_patterns=["*.safetensors", "*.json", "*.txt", "*.pt", "*.model"])
        model = ChatterboxTurboTTS.from_local(d, dev)
else:
    from chatterbox.tts import ChatterboxTTS
    model = ChatterboxTTS.from_pretrained(device=dev)
for line in json.load(open(a.lines)):
    torch.manual_seed(a.seed)
    kw = {} if a.model == "turbo" else dict(exaggeration=a.exaggeration, cfg_weight=a.cfg)
    if a.ref:
        kw["audio_prompt_path"] = a.ref
    wav = model.generate(line["text"], **kw)
    path = line.get("out") or os.path.join(a.out, line["id"] + ".wav")
    ta.save(path, wav, model.sr)
    print(f"{line.get('id', os.path.basename(path))}: {wav.shape[-1] / model.sr:.2f} s → {path}")
