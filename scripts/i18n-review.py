"""Writes docs/translations-review.md: every key with its English and Sinhala text, grouped by namespace."""
import json, pathlib, sys

root = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parent.parent
en = json.loads((root / "messages/en.json").read_text(encoding="utf-8"))
si = json.loads((root / "messages/si.json").read_text(encoding="utf-8"))
# The privacy policy and terms are in files of their own.
en["legalPages"] = json.loads((root / "messages/legal.en.json").read_text(encoding="utf-8"))
si["legalPages"] = json.loads((root / "messages/legal.si.json").read_text(encoding="utf-8"))


def flat(node, prefix=""):
    if isinstance(node, dict):
        for k, v in node.items():
            yield from flat(v, f"{prefix}.{k}" if prefix else k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            if v != "":
                yield from flat(v, f"{prefix}[{i}]")
    else:
        yield prefix, node


def cell(text):
    return str(text).replace("|", "\\|").replace("\n", "<br>")


si_flat = dict(flat(si))
rows = list(flat(en))
groups = {}
for key, text in rows:
    groups.setdefault(key.split(".")[0].split("[")[0], []).append((key, text))

GLOSSARY = [
    ("FixIT", "FixIT", "Brand name, never translated."),
    ("NIC", "NIC", "National Identity Card, kept as the acronym Sri Lankans use."),
    ("BR (business registration)", "BR", "Kept as the acronym; spelled out where it is a document name."),
    ("job", "වැඩ / වැඩය", "Plain everyday word rather than රැකියාව (employment)."),
    ("quotation", "මිල ගණන", "What a professional sends: price, time and plan."),
    ("professional", "වෘත්තිකයා", "The person or company doing the work."),
    ("service provider", "සේවා සපයන්නා", ""),
    ("customer", "පාරිභෝගිකයා", ""),
    ("verified", "තහවුරු කළ", "Checked by the FixIT team."),
    ("dispute", "පැමිණිල්ල", "Opened when the two sides cannot agree."),
    ("review / rating", "සමාලෝචනය / ශ්‍රේණිගත කිරීම", ""),
    ("portfolio", "කෘති සංග්‍රහය", ""),
    ("shortlist", "කෙටි ලැයිස්තුව", ""),
    ("booking", "වෙන් කිරීම", ""),
    ("coordinator", "සම්බන්ධීකාරක", "A FixIT admin who follows a large job."),
    ("suspend (an account)", "අත්හිටුවන්න", ""),
    ("category / type of work", "සේවා වර්ගය / වැඩ වර්ගය", ""),
    ("audit log", "විගණන සටහන", "What admins have done."),
    ("Log in", "ඇතුළු වන්න", "Polite imperative, used for every call to action."),
    ("Post a Job", "වැඩක් පළ කරන්න", ""),
    ("LKR amounts", "රු. 15,000", "Formatted by Intl for si-LK; English shows LKR 15,000."),
    ("dates and times", "2026 දෙසැ 24 · 14.05", "Written by src/i18n/format.ts, since Chrome has no Sinhala date data (24-hour clock); English uses Intl with en-LK."),
]

out = [
    "# FixIT translations review",
    "",
    "Every text the website shows, in English and Sinhala, generated from `messages/en.json` and",
    "`messages/si.json` (the privacy policy and terms: `messages/legal.*.json`). Edit the JSON files, not this table; regenerate it with",
    "`python scripts/i18n-review.py`.",
    "",
    "- Tone: natural, polite Sri Lankan Sinhala (කරුණාකර …, … කරන්න), short enough for the same box as the English.",
    "- `{name}` style placeholders are filled in by the app and must stay in both languages.",
    "- `one` / `other` keys are plural forms; Sinhala usually needs the same text for both.",
    f"- {len(rows)} texts in {len(groups)} groups.",
    "",
    "## Glossary",
    "",
    "| English | Sinhala | Note |",
    "| --- | --- | --- |",
]
out += [f"| {cell(a)} | {cell(b)} | {cell(c)} |" for a, b, c in GLOSSARY]
out.append("")
for name, items in groups.items():
    out += [f"## {name}", "", "| Key | English | Sinhala |", "| --- | --- | --- |"]
    out += [f"| `{k}` | {cell(v)} | {cell(si_flat.get(k, '**MISSING**'))} |" for k, v in items]
    out.append("")
target = root / "docs/translations-review.md"
target.parent.mkdir(exist_ok=True)
target.write_text("\n".join(out), encoding="utf-8")
print(f"wrote {target} with {len(rows)} rows")
