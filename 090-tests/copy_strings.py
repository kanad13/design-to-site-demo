#!/usr/bin/env python3
"""Extracts the exact strings from 030-workspace/inputs/copy.md.

One parser feeds two consumers: render_mockup.sh exports the strings to the browser
probe, and test_structure.py checks that the mockup shows every one of them. That keeps
copy.md the single home for the page text.
"""
import json
import re
import sys
from pathlib import Path

COPY_MD = Path(__file__).resolve().parent.parent / "030-workspace" / "inputs" / "copy.md"


def strings(path: Path = COPY_MD) -> list[str]:
    found: list[str] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        numbered = re.match(r"^\d+\. (.+)$", line)
        if numbered:
            found.extend(part.strip() for part in numbered.group(1).split(" — "))
            continue
        bullet = re.match(r"^- ([^:]+): (.+)$", line)
        if not bullet:
            continue
        label, value = bullet.group(1), bullet.group(2).strip()
        if label == "Stats":
            for stat in value.split(" · "):
                number, _, caption = stat.partition(" ")
                found.extend([number, caption])
        elif label in ("Links", "Form fields"):
            found.extend(part.strip() for part in value.split(","))
        else:
            found.append(value)
    # Preserve order, drop repeats such as the footer's second "Contact".
    return list(dict.fromkeys(found))


if __name__ == "__main__":
    json.dump(strings(), sys.stdout, ensure_ascii=False)
