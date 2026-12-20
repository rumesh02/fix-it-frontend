"""Merge a batch of texts into messages/en.json and messages/si.json.

Usage: python scripts/i18n-merge.py batch.json
batch.json is {"en": {...}, "si": {...}} with the same keys in both. Existing keys are replaced.
Sinhala text gets the zero-width joiner for yansaya (්‍ය) and rakaransaya (්‍ර), so they render joined.
"""
import json, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "messages"
ZWJ = "\u200d"


def shape(v):
    if isinstance(v, dict):
        return {k: shape(x) for k, x in v.items()}
    if isinstance(v, list):
        return [shape(x) for x in v]
    return type(v).__name__


def norm_si(v):
    if isinstance(v, dict):
        return {k: norm_si(x) for k, x in v.items()}
    if isinstance(v, list):
        return [norm_si(x) for x in v]
    if isinstance(v, str):
        v = v.replace(ZWJ, "")
        return v.replace("\u0dca\u0dba", "\u0dca" + ZWJ + "\u0dba").replace("\u0dca\u0dbb", "\u0dca" + ZWJ + "\u0dbb")
    return v


def merge(base, extra):
    for k, v in extra.items():
        if isinstance(v, dict) and isinstance(base.get(k), dict):
            merge(base[k], v)
        else:
            base[k] = v


def check(en, si, path=""):
    problems = []
    if isinstance(en, dict):
        for k in en:
            if k not in si:
                problems.append(f"{path}.{k} missing in si")
            else:
                problems += check(en[k], si[k], f"{path}.{k}")
    elif isinstance(en, list):
        if not isinstance(si, list) or len(si) != len(en):
            problems.append(f"{path}: list length differs")
        else:
            for i, (a, b) in enumerate(zip(en, si)):
                problems += check(a, b, f"{path}[{i}]")
    return problems


batch = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
problems = check(batch["en"], batch["si"]) + [p.replace("missing in si", "missing in en") for p in check(batch["si"], batch["en"]) if "missing" in p]
if problems:
    sys.exit("Not merged:\n" + "\n".join(problems))
for lang, data in (("en", batch["en"]), ("si", norm_si(batch["si"]))):
    f = ROOT / f"{lang}.json"
    current = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
    merge(current, data)
    f.write_text(json.dumps(current, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("merged", ", ".join(batch["en"].keys()))
