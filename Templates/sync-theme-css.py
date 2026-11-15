#!/usr/bin/env python3
"""Synchronize the CSS snapshot used by both ThemeGen implementations."""

import argparse
import json
from pathlib import Path
import re
import sys


HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent / "global.css"
TARGET = HERE / "theme-core.js"
BASE_CSS = re.compile(
    r'(?m)^[ \t]*const baseCSS = (?P<literal>"(?:\\.|[^"\\\r\n])*");[ \t]*(?=\r?$)'
)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="report differences without writing")
    args = parser.parse_args()

    try:
        # CSS snapshots use LF regardless of the source file's platform line endings.
        css = SOURCE.read_text(encoding="utf-8")
        core = TARGET.read_bytes().decode("utf-8")
        matches = list(BASE_CSS.finditer(core))
        if len(matches) != 1:
            raise ValueError("expected exactly one baseCSS string in theme-core.js")
        match = matches[0]
        embedded = json.loads(match.group("literal"))
        if not isinstance(embedded, str):
            raise ValueError("baseCSS is not a string")
    except (OSError, UnicodeError, ValueError) as error:
        print(f"Theme CSS synchronization failed: {error}", file=sys.stderr)
        return 2

    if embedded == css:
        print("Theme CSS is up to date.")
        return 0
    if args.check:
        print("Theme CSS is out of date. Run python Templates/sync-theme-css.py.", file=sys.stderr)
        return 1

    # Only replace the string literal, preserving all other bytes and line endings.
    start, end = match.span("literal")
    updated = core[:start] + json.dumps(css, ensure_ascii=False) + core[end:]
    try:
        TARGET.write_bytes(updated.encode("utf-8"))
    except OSError as error:
        print(f"Theme CSS synchronization failed: {error}", file=sys.stderr)
        return 2
    print("Updated the CSS snapshot in Templates/theme-core.js.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
